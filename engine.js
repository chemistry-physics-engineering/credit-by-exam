/* Credit by Exam diagnostic: intake -> exam (timed parts, calculator, formula sheet) -> results to the Google Form -> Cal.com. */
(function () {
  'use strict';
  var C = window.CBE_CONFIG, L = window.CBE, SHEETS = window.CBE_SHEETS || {};
  var app = document.getElementById('app');
  var KEY = 'cbe-state-v' + C.version;
  var byId = {};
  L.items.forEach(function (it) { if (byId[it.id]) { console.warn('duplicate id', it.id); } byId[it.id] = it; });
  var PREFIX = { clep: 'CLEP', ab: 'AB', bc: 'BC', p1: 'P1', p2: 'P2', cm: 'CM', ce: 'CE', 'ch-precalc': 'PRE', 'ch-calc1': 'C1', 'ch-calc2': 'C2', 'ch-calc3': 'C3', 'ch-chem1': 'CHEM',
    'ch-calg': 'CALG', 'ch-de': 'DE', 'ch-la': 'LA', 'ch-stat': 'STAT', 'ch-chem2': 'CHEM2', 'ch-orgo1': 'ORGO', 'ch-statics': 'STX', 'ch-dynamics': 'DYN', 'ch-mom': 'MOM', 'ch-circuits': 'CIRC', 'ch-thermo': 'THRM' };

  // ------------------------------------------------------------------ state (kept in localStorage so a reload resumes)
  function fresh() {
    return { stage: 'intake', intake: { pay: [] }, pick: null, exam: null, rid: null, order: [], part: 0, cur: 0, deadlines: [], used: [],
             answers: {}, flags: {}, time: {}, away: { n: 0, ms: 0 }, partialSent: false, sent: false, startedAt: null, finishedAt: null, timedOut: [] };
  }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); return s && s.stage ? s : null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: the exam still works, it just can't resume */ } }
  var S = load() || fresh();
  if (S.exam && !C.exams[S.exam]) { S = fresh(); }

  // ------------------------------------------------------------------ small DOM helpers
  function el(tag, attrs) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) { return; }
      if (k === 'text') { n.textContent = v; } else if (k === 'html') { n.innerHTML = v; }
      else if (k.slice(0, 2) === 'on') { n.addEventListener(k.slice(2), v); } else { n.setAttribute(k, v === true ? '' : v); }
    });
    for (var i = 2; i < arguments.length; i++) { add(n, arguments[i]); }
    return n;
  }
  function add(n, kid) {
    if (arguments.length > 2) { for (var i = 1; i < arguments.length; i++) { add(n, arguments[i]); } return; }
    if (kid === null || kid === undefined || kid === false) { return; }
    if (Array.isArray(kid)) { kid.forEach(function (k) { add(n, k); }); return; }
    n.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid);
  }
  function clear(n) { while (n.firstChild) { n.removeChild(n.firstChild); } }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function clock(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + pad(s % 60); }
  function stamp(t) { var d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function typeset(node, tries) {
    tries = tries || 0;
    // MathJax measures fonts from the page, so a node typeset before it is attached comes out with NaN sizes. Wait until it is attached.
    var ready = window.MathJax && MathJax.typesetPromise && node.isConnected;
    if (ready) { MathJax.typesetPromise([node]).catch(function (e) { console.warn(e); }); }
    else if (tries < 100) { setTimeout(function () { typeset(node, tries + 1); }, node.isConnected ? 150 : 30); }
  }
  function top() { window.scrollTo(0, 0); }
  function exam() { return C.exams[S.exam]; }
  function nQuestions(ex) { return ex.parts.reduce(function (a, p) { return a + p.draw.reduce(function (b, d) { return b + d[1]; }, 0); }, 0); }
  function nMinutes(ex) { return ex.parts.reduce(function (a, p) { return a + p.minutes; }, 0); }

  // ------------------------------------------------------------------ leaving the page
  var awayStart = null;
  function goneAway() { if (S.stage === 'exam' && awayStart === null) { awayStart = Date.now(); } }
  function cameBack() {
    if (awayStart !== null) { var ms = Date.now() - awayStart; awayStart = null; if (ms > 800 && S.stage === 'exam') { S.away.n++; S.away.ms += ms; save(); } }
  }
  window.addEventListener('blur', goneAway);
  window.addEventListener('focus', cameBack);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { goneAway(); } else { cameBack(); } });
  // If the student leaves before finishing, send what we have once, so the intake answers are never lost.
  window.addEventListener('pagehide', function () {
    if (S.stage === 'intake' || S.sent || S.partialSent || !intakeComplete()) { return; }
    commitTime();
    var body = formBody(true);
    if (!window.CBE_DRYRUN && navigator.sendBeacon) {
      try { navigator.sendBeacon(C.form.action, new Blob([body.toString()], { type: 'application/x-www-form-urlencoded' })); } catch (e) { return; }
    }
    if (window.CBE_DRYRUN) { window.CBE_LAST_BEACON = body.toString(); }
    S.partialSent = true; save();
  });

  // ------------------------------------------------------------------ intake
  function intakeComplete() { return C.intake.every(function (q) { return !q.required || !problem(q); }); }
  function problem(q) {
    var v = S.intake[q.key];
    if (q.type === 'checkbox') { return q.required && !(v && v.length) ? 'Please check at least one.' : ''; }
    v = (v || '').trim();
    if (q.required && !v) { return q.type === 'radio' ? 'Please choose one.' : 'Please fill this in.'; }
    if (q.key === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { return 'That email doesn\u2019t look right.'; }
    if (q.key === 'phone' && v && v.replace(/\D/g, '').length < 7) { return 'Please include the full phone number.'; }
    return '';
  }
  function routeFor() { return C.route[S.intake.exam] || null; }

  function showIntake() {
    document.body.classList.remove('examining');
    var errs = {};
    var form = el('form', { novalidate: true, onsubmit: function (e) { e.preventDefault(); next(); } });
    C.intake.forEach(function (q) {
      var fs = el('fieldset', { id: 'fs-' + q.key });
      var err = el('p', { class: 'field-err', id: 'err-' + q.key, 'aria-live': 'polite' });
      errs[q.key] = { fs: fs, err: err };
      var lbl = [q.label, q.required ? el('span', { class: 'req', 'aria-hidden': 'true', text: '*' }) : null];
      if (q.type === 'radio' || q.type === 'checkbox') {
        add(fs, el('legend', null, lbl));
        q.options.forEach(function (o, i) {
          var id = q.key + '-' + i;
          var inp = el('input', { type: q.type, name: q.key, id: id, value: o });
          if (q.type === 'radio' ? S.intake[q.key] === o : (S.intake[q.key] || []).indexOf(o) >= 0) { inp.checked = true; }
          inp.addEventListener('change', function () {
            if (q.type === 'radio') { S.intake[q.key] = o; } else {
              var cur = S.intake[q.key] || [];
              S.intake[q.key] = inp.checked ? cur.concat([o]).filter(function (x, k, a) { return a.indexOf(x) === k; }) : cur.filter(function (x) { return x !== o; });
            }
            if (q.key === 'exam') { S.pick = null; drawPick(); }
            fs.classList.remove('invalid'); err.textContent = '';
            save();
          });
          add(fs, el('label', { class: 'choice', for: id }, inp, el('span', { text: (q.labels && q.labels[o]) || o })));
        });
      } else {
        add(fs, el('label', { class: 'qlabel', for: 'in-' + q.key }, lbl));
        var box = q.type === 'paragraph'
          ? el('textarea', { id: 'in-' + q.key, rows: 3 })
          : el('input', { id: 'in-' + q.key, type: q.key === 'email' ? 'email' : q.key === 'phone' ? 'tel' : 'text', autocomplete: q.autocomplete || null, inputmode: q.inputmode || null });
        box.value = S.intake[q.key] || '';
        box.addEventListener('input', function () { S.intake[q.key] = box.value; fs.classList.remove('invalid'); err.textContent = ''; save(); });
        add(fs, box);
      }
      add(fs, err);
      add(form, fs);
      if (q.key === 'exam') { add(form, pickSlot); }
    });

    var pickSlot = el('div');
    // pickSlot must exist before the loop appends it, so build the loop after declaring it (see drawPick below).
    function drawPick() {
      clear(pickSlot);
      var r = routeFor();
      if (!r || r.length < 2) { return; }
      if (S.pick && r.indexOf(S.pick) < 0) { S.pick = null; }
      var fs = el('fieldset', { class: 'pickbox', id: 'fs-pick' });
      add(fs, el('legend', null, C.pickLabel[S.intake.exam] || 'Which one?', el('span', { class: 'req', 'aria-hidden': 'true', text: '*' })));
      r.forEach(function (k, i) {
        var ex = C.exams[k], id = 'pick-' + i;
        var inp = el('input', { type: 'radio', name: 'pick', id: id, value: k });
        if (S.pick === k) { inp.checked = true; }
        inp.addEventListener('change', function () { S.pick = k; fs.classList.remove('invalid'); perr.textContent = ''; save(); });
        add(fs, el('label', { class: 'choice', for: id }, inp, el('span', null, ex.short, el('span', { class: 'small', text: '  \u00b7  ' + nQuestions(ex) + ' questions, ' + nMinutes(ex) + ' min' }))));
      });
      var perr = el('p', { class: 'field-err', id: 'err-pick' });
      add(fs, perr);
      add(pickSlot, fs);
    }

    function next() {
      var first = null;
      C.intake.forEach(function (q) {
        var p = problem(q);
        errs[q.key].err.textContent = p;
        errs[q.key].fs.classList.toggle('invalid', !!p);
        if (p && !first) { first = errs[q.key].fs; }
      });
      var r = routeFor();
      if (r && r.length > 1 && !S.pick) {
        var pf = document.getElementById('fs-pick');
        if (pf) { pf.classList.add('invalid'); document.getElementById('err-pick').textContent = 'Please choose one.'; if (!first) { first = pf; } }
      }
      if (first) {
        first.scrollIntoView({ block: 'center' });
        var f = first.querySelector('input, textarea'); if (f) { f.focus({ preventScroll: true }); }
        return;
      }
      if (!r.length) {   // "Not sure yet": no diagnostic; send the intake and go straight to booking
        S.exam = null; S.order = []; S.answers = {}; S.rid = makeRid(); S.startedAt = null; S.finishedAt = Date.now();
        S.sent = false; S.partialSent = false; S.stage = 'done'; sendState = 'idle';
        save(); render(); top(); return;
      }
      S.exam = r.length > 1 ? S.pick : r[0];
      S.stage = 'rules';
      save(); render(); top();
    }

    clear(app);
    add(app, el('div', { class: 'card' },
      el('p', { class: 'eyebrow', text: 'Free diagnostic' }),
      el('h1', { text: 'Credit by Exam Coaching' }),
      el('p', { class: 'sub', text: 'Interested in earning credit through CLEP, AP, or a challenge exam instead of paying for the course? Answer a few quick questions, take a short diagnostic (about 45 minutes), then book a free call with Ken to go over your results.' }),
      el('p', { class: 'small', html: 'Fields marked <span class="req">*</span> are required. Your answers are saved on this device as you go.' })));
    // Re-run the loop now that pickSlot exists.
    clear(form);
    C.intake.forEach(function (q) { add(form, errs[q.key].fs); if (q.key === 'exam') { add(form, pickSlot); } });
    drawPick();
    add(form, el('div', { class: 'row' }, el('button', { type: 'submit', class: 'primary', text: 'Continue to the diagnostic' })));
    add(app, el('div', { class: 'card' }, form));
  }

  // ------------------------------------------------------------------ rules
  function showRules() {
    document.body.classList.remove('examining');
    var ex = exam();
    clear(app);
    var partsList = el('ul', { class: 'rules' }, ex.parts.map(function (p) {
      var n = p.draw.reduce(function (a, d) { return a + d[1]; }, 0);
      return el('li', null, el('b', { text: (ex.parts.length > 1 ? p.name + ': ' : '') + n + ' questions in ' + p.minutes + ' minutes' }), ', ' + (p.calc ? 'calculator allowed.' : 'no calculator.'));
    }));
    var anyCalc = ex.parts.some(function (p) { return p.calc; }), anyNo = ex.parts.some(function (p) { return !p.calc; });
    add(app, el('div', { class: 'card' },
      el('p', { class: 'eyebrow', text: 'Diagnostic \u00b7 ' + nQuestions(ex) + ' questions \u00b7 ' + nMinutes(ex) + ' minutes' }),
      el('h1', { text: ex.title }),
      el('p', { class: 'sub', text: 'Hi ' + firstName() + '. This is a shorter version of the real exam, so Ken can see what you already know and what you\u2019d need to learn.' }),
      el('h2', { text: 'About the real exam' }),
      el('p', { text: ex.real }),
      el('h2', { text: 'This diagnostic' }),
      partsList,
      el('h2', { text: 'Rules' }),
      el('ul', { class: 'rules' },
        el('li', { text: 'Have a pencil and scratch paper ready.' }),
        anyCalc ? el('li', { text: 'In calculator parts, use the built-in calculator (the Calculator button at the top) or your own graphing or scientific calculator.' }) : null,
        anyNo ? el('li', { text: 'In no-calculator parts, don\u2019t use a calculator of any kind.' }) : null,
        el('li', { text: 'The Formula sheet button opens a reference sheet next to the questions, so you never need to leave this tab.' }),
        el('li', { text: 'No AI, internet, notes, books or help from anyone. An honest result is what makes the call useful.' }),
        el('li', { text: 'You can go back, change answers and flag questions within a part. Once you finish a part, you can\u2019t return to it.' }),
        el('li', { text: 'If you have no idea, leave it blank instead of guessing. That tells Ken more than a lucky guess.' }),
        el('li', { text: 'The timer keeps running if you close the tab. Reopen this page on the same device to continue.' })),
      el('div', { class: 'row', style: 'margin-top:18px' },
        el('button', { class: 'primary', text: 'Start ' + (ex.parts.length > 1 ? ex.parts[0].name : 'the exam'), onclick: startExam }),
        el('button', { class: 'quiet', text: 'Back to the questions', onclick: function () { S.stage = 'intake'; save(); render(); top(); } }))));
  }
  function firstName() { return ((S.intake.name || '').trim().split(/\s+/)[0]) || 'there'; }

  // ------------------------------------------------------------------ assembling the exam
  function draw(ex) {
    var used = {}, order = [];
    ex.parts.forEach(function (p, pi) {
      p.draw.forEach(function (d) {
        var lv = d[2].split(',');
        var pool = shuffle(L.items.filter(function (it) { return it.t === d[0] && lv.indexOf(it.lv) >= 0 && !used[it.id] && (p.calc || !it.c); }));
        if (p.calc) { pool.sort(function (a, b) { return (b.c || 0) - (a.c || 0); }); }   // calculator parts lead with calculator questions
        if (pool.length < d[1]) { console.warn('short pool', ex.title, d, pool.length); }
        pool.slice(0, d[1]).forEach(function (it) {
          used[it.id] = true;
          order.push({ id: it.id, part: pi, perm: it.type === 'mc' ? shuffle(it.opts.map(function (o, k) { return k; })) : null });
        });
      });
    });
    return order;
  }
  function makeRid() {
    var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    var r = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint8Array(5)) : [0, 0, 0, 0, 0].map(function () { return Math.random() * 256; });
    for (var i = 0; i < 5; i++) { s += abc[Math.floor(r[i]) % abc.length]; }
    return (S.exam ? PREFIX[S.exam] || 'X' : 'NS') + '-' + s;
  }
  function startExam() {
    var ex = exam();
    S.order = draw(ex); S.rid = makeRid(); S.answers = {}; S.flags = {}; S.time = {}; S.away = { n: 0, ms: 0 };
    S.part = 0; S.cur = 0; S.startedAt = Date.now(); S.deadlines = []; S.used = []; S.timedOut = []; S.partialSent = false; S.sent = false;
    beginPart();
  }
  function beginPart() {
    S.deadlines[S.part] = Date.now() + exam().parts[S.part].minutes * 60000;
    S.cur = 0; S.stage = 'exam';
    panel = null;
    save(); render(); top();
  }
  function partItems(p) { return S.order.filter(function (o) { return o.part === p; }); }

  // ------------------------------------------------------------------ exam screen
  var panel = null, shownAt = null, tickTimer = null, confirmOpen = false;
  var sheetNode = null, calcNode = null, calcAngle = null;
  function commitTime() {
    if (shownAt === null || S.stage !== 'exam') { return; }
    var o = partItems(S.part)[S.cur];
    if (o) { S.time[o.id] = (S.time[o.id] || 0) + (Date.now() - shownAt); }
    shownAt = Date.now();
  }
  function go(idx) { commitTime(); S.cur = idx; confirmOpen = false; save(); showExam(); }

  function showExam() {
    document.body.classList.add('examining');
    document.body.classList.toggle('panel-open', !!panel);
    var ex = exam(), p = ex.parts[S.part], list = partItems(S.part), o = list[S.cur], it = byId[o.id];
    shownAt = Date.now();
    clear(app);

    var timerEl = el('span', { class: 'timer', 'aria-label': 'Time left in this part' });
    var tools = el('div', { class: 'tools' },
      el('button', { type: 'button', 'aria-pressed': panel === 'sheet' ? 'true' : 'false', text: 'Formula sheet', onclick: function () { togglePanel('sheet'); } }),
      p.calc ? el('button', { type: 'button', 'aria-pressed': panel === 'calc' ? 'true' : 'false', text: 'Calculator', onclick: function () { togglePanel('calc'); } }) : null);
    add(app, el('div', { class: 'topbar' }, el('div', { class: 'inner' },
      el('span', { class: 'where' }, el('b', { text: ex.short }), ex.parts.length > 1 ? ' \u00b7 ' + p.name : '', ' \u00b7 ' + (p.calc ? 'Calculator allowed' : 'No calculator')),
      el('span', { class: 'row', style: 'gap:14px' }, timerEl, tools))));

    var main = el('div', { class: 'exam-main' });
    var grid = el('div', { class: 'exam-grid' + (panel ? ' with-panel' : '') }, main);
    if (panel) { add(grid, panelNode()); }
    add(app, grid);

    // question card
    var a = S.answers[o.id];
    var msg = el('p', { class: 'msg', 'aria-live': 'polite' });
    var body;
    if (it.type === 'mc') {
      body = el('div', { class: 'opts', role: 'group', 'aria-label': 'Answer choices' }, o.perm.map(function (idx, k) {
        var chosen = a && a.v === idx;
        return el('button', { type: 'button', class: 'opt', 'aria-pressed': chosen ? 'true' : 'false', onclick: function () {
          var prev = S.answers[o.id];
          if (prev && prev.v === idx) { delete S.answers[o.id]; }
          else { S.answers[o.id] = { v: idx, ch: (prev ? (prev.ch || 0) + 1 : 0) }; }
          save();
          Array.prototype.forEach.call(body.children, function (b, j) { b.setAttribute('aria-pressed', S.answers[o.id] && o.perm[j] === S.answers[o.id].v ? 'true' : 'false'); });
          drawGrid();
        } }, el('span', { class: 'key', text: 'ABCDE'[k] }), el('span', { class: 'otext', html: it.opts[idx] }));
      }));
    } else {
      var input = el('input', { type: 'text', inputmode: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Your answer' });
      var pv = el('div', { class: 'preview' });
      input.value = a ? a.v : '';
      var show = function () {
        var raw = input.value.trim();
        if (!raw) { pv.textContent = ''; return; }
        try { pv.textContent = 'Reads as: ' + L.fmt(L.evaluate(raw, { angle: ex.angle })); }
        catch (e) { pv.textContent = 'Can\u2019t read this yet: ' + e.message; }
      };
      input.addEventListener('input', function () {
        var raw = input.value.trim();
        if (raw) { S.answers[o.id] = { v: raw, ch: a ? (a.ch || 0) + 1 : 0 }; } else { delete S.answers[o.id]; }
        save(); show(); drawGrid();
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); if (S.cur < list.length - 1) { go(S.cur + 1); } } });
      show();
      body = el('div', null,
        el('div', { class: 'answer-row' }, input, it.unit ? el('span', { class: 'unit', html: it.unit }) : null),
        pv,
        el('p', { class: 'hint', text: 'Type a number (3 significant figures is plenty) or an exact form such as 3/4, 2sqrt(3), pi/6 or 2.5e-3.' }));
      setTimeout(function () { input.focus({ preventScroll: true }); }, 0);
    }
    var flagBtn = el('button', { type: 'button', class: 'flag', 'aria-pressed': S.flags[o.id] ? 'true' : 'false', text: S.flags[o.id] ? '\u2691 Flagged' : '\u2690 Flag for review', onclick: function () {
      if (S.flags[o.id]) { delete S.flags[o.id]; } else { S.flags[o.id] = true; }
      save(); flagBtn.setAttribute('aria-pressed', S.flags[o.id] ? 'true' : 'false'); flagBtn.textContent = S.flags[o.id] ? '\u2691 Flagged' : '\u2690 Flag for review'; drawGrid();
    } });
    var card = el('div', { class: 'card' },
      el('div', { class: 'qhead' }, el('span', { class: 'num', text: 'Question ' + (S.cur + 1) + ' of ' + list.length }), flagBtn),
      el('div', { class: 'prompt', html: it.q }),
      it.fig ? el('div', { class: 'fig', html: it.fig }) : null,
      body, msg,
      el('div', { class: 'navbar' },
        el('button', { type: 'button', text: '\u2190 Previous', disabled: S.cur === 0 ? true : null, onclick: function () { go(S.cur - 1); } }),
        S.cur < list.length - 1
          ? el('button', { type: 'button', class: 'primary', text: 'Next \u2192', onclick: function () { go(S.cur + 1); } })
          : el('button', { type: 'button', class: 'primary', text: 'Review and finish', onclick: function () { confirmOpen = true; drawGrid(); gridCard.scrollIntoView({ block: 'start', behavior: 'smooth' }); } })));
    add(main, card);
    typeset(card);

    // navigator card
    var gridCard = el('div', { class: 'card' });
    add(main, gridCard);
    function drawGrid() {
      clear(gridCard);
      var blank = list.filter(function (x) { return !S.answers[x.id]; }).length;
      var flagged = list.filter(function (x) { return S.flags[x.id]; }).length;
      add(gridCard, el('h2', { style: 'margin-top:0', text: (ex.parts.length > 1 ? p.name + ' questions' : 'Questions') }));
      add(gridCard, el('div', { class: 'qgrid' }, list.map(function (x, k) {
        var cls = [S.answers[x.id] ? 'answered' : '', S.flags[x.id] ? 'flagged' : '', k === S.cur ? 'current' : ''].join(' ').trim();
        return el('button', { type: 'button', class: cls, 'aria-label': 'Question ' + (k + 1) + (S.answers[x.id] ? ', answered' : ', blank') + (S.flags[x.id] ? ', flagged' : ''),
          text: (k + 1) + (S.flags[x.id] ? '\u2691' : ''), onclick: function () { go(k); } });
      })));
      add(gridCard, el('div', { class: 'legend' }, el('span', { text: (list.length - blank) + ' answered' }), el('span', { text: blank + ' blank' }), el('span', { text: flagged + ' flagged' })));
      var last = S.part === ex.parts.length - 1;
      var finishLabel = last ? 'Finish the exam' : 'Finish ' + p.name;
      if (!confirmOpen) {
        add(gridCard, el('div', { class: 'row', style: 'margin-top:14px' }, el('button', { type: 'button', text: finishLabel, onclick: function () { confirmOpen = true; drawGrid(); } })));
      } else {
        add(gridCard, el('div', { class: 'confirm', role: 'alert' },
          el('p', { text: (blank ? 'You have ' + blank + ' blank question' + (blank === 1 ? '' : 's') + '. ' : 'Every question has an answer. ') +
            (last ? 'Finishing sends your results to Ken.' : 'Once you move on, you can\u2019t come back to ' + p.name + '.') }),
          el('div', { class: 'row' },
            el('button', { type: 'button', class: 'primary', text: last ? 'Yes, finish and send' : 'Yes, move on', onclick: function () { endPart(false); } }),
            el('button', { type: 'button', text: 'Keep working', onclick: function () { confirmOpen = false; drawGrid(); } }))));
      }
    }
    drawGrid();

    // timer
    if (tickTimer) { clearInterval(tickTimer); }
    var tick = function () {
      var left = S.deadlines[S.part] - Date.now();
      timerEl.textContent = clock(left) + ' left';
      timerEl.classList.toggle('low', left < 120000);
      if (left <= 0) { clearInterval(tickTimer); tickTimer = null; endPart(true); }
    };
    tick();
    if (S.stage === 'exam') { tickTimer = setInterval(tick, 1000); }
  }

  function endPart(timedOut) {
    if (S.stage !== 'exam') { return; }
    commitTime(); shownAt = null; confirmOpen = false;
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
    S.used[S.part] = Math.min(Date.now(), S.deadlines[S.part]) - (S.deadlines[S.part] - exam().parts[S.part].minutes * 60000);
    if (timedOut) { S.timedOut.push(S.part); }
    if (S.part < exam().parts.length - 1) { S.part++; S.stage = 'between'; save(); render(); top(); }
    else { finish(); }
  }

  function showBetween(timedOut) {
    document.body.classList.remove('examining', 'panel-open');
    var ex = exam(), p = ex.parts[S.part], prev = ex.parts[S.part - 1];
    var n = partItems(S.part).length;
    clear(app);
    add(app, el('div', { class: 'card' },
      el('p', { class: 'eyebrow', text: ex.short }),
      el('h1', { text: prev.name + ' is done' }),
      timedOut ? el('p', { class: 'msg warn', text: 'Time ran out on ' + prev.name + '. Your answers so far were saved.' }) : null,
      el('p', { text: 'Next: ' + p.name + ', ' + n + ' questions in ' + p.minutes + ' minutes, ' + (p.calc ? 'calculator allowed (built-in or your own).' : 'no calculator.') }),
      el('p', { class: 'small', text: 'Take a short breath if you need one. The timer starts when you press the button.' }),
      el('div', { class: 'row' }, el('button', { class: 'primary', text: 'Start ' + p.name, onclick: beginPart }))));
  }

  // ------------------------------------------------------------------ side panel: formula sheet and calculator
  function togglePanel(which) { commitTime(); panel = panel === which ? null : which; showExam(); }
  function panelNode() {
    var title = panel === 'sheet' ? 'Formula sheet' : 'Calculator';
    var inner = panel === 'sheet' ? getSheet() : getCalc();
    return el('aside', { class: 'panel', 'aria-label': title },
      el('div', { class: 'phead' }, el('h2', { text: title }), el('button', { type: 'button', class: 'close', text: 'Close', onclick: function () { togglePanel(panel); } })),
      inner);
  }
  function getSheet() {
    if (!sheetNode || sheetNode.getAttribute('data-sheet') !== exam().sheet) {
      var sh = SHEETS[exam().sheet] || { html: '<p>No formula sheet for this exam.</p>' };
      sheetNode = el('div', { class: 'sheet', 'data-sheet': exam().sheet, html: sh.html });
      typeset(sheetNode);
    }
    return sheetNode;
  }
  function getCalc() {
    if (calcNode) { return calcNode; }
    calcAngle = calcAngle || exam().angle || 'rad';
    var hist = [], ans;
    var screen = el('div', { class: 'screen', 'aria-live': 'polite' }, el('div', { class: 'small', text: 'Type an expression and press Enter. Click a result to reuse it.' }));
    var input = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Calculator input' });
    var cerr = el('div', { class: 'cerr' });
    function ins(t) {
      var s = input.selectionStart == null ? input.value.length : input.selectionStart, e = input.selectionEnd == null ? s : input.selectionEnd;
      input.value = input.value.slice(0, s) + t + input.value.slice(e);
      input.focus(); input.setSelectionRange(s + t.length, s + t.length);
    }
    function run() {
      var x = input.value.trim();
      if (!x) { return; }
      try {
        var r = L.evaluate(x, { angle: calcAngle, ans: ans });
        ans = r; hist.push(x); cerr.textContent = '';
        if (hist.length === 1) { clear(screen); }
        var rtxt = L.fmt(r);
        add(screen, el('div', { class: 'h' }, el('span', { class: 'x', text: x }),
          el('span', { class: 'r', title: 'Use this result', text: '= ' + rtxt, onclick: function () { ins(String(+r.toPrecision(10))); } })));
        screen.scrollTop = screen.scrollHeight;
        input.value = '';
      } catch (err) { cerr.textContent = err.message; }
    }
    var hpos = null;
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); run(); hpos = null; }
      else if (e.key === 'ArrowUp' && hist.length) { e.preventDefault(); hpos = hpos === null ? hist.length - 1 : Math.max(0, hpos - 1); input.value = hist[hpos]; }
      else if (e.key === 'ArrowDown' && hpos !== null) { e.preventDefault(); hpos = Math.min(hist.length, hpos + 1); input.value = hpos === hist.length ? '' : hist[hpos]; }
    });
    var modeBtns = ['deg', 'rad'].map(function (m) {
      return el('button', { type: 'button', 'aria-pressed': calcAngle === m ? 'true' : 'false', text: m === 'deg' ? 'Degrees' : 'Radians', onclick: function () {
        calcAngle = m; modeBtns.forEach(function (b, k) { b.setAttribute('aria-pressed', ['deg', 'rad'][k] === m ? 'true' : 'false'); });
      } });
    });
    var K = [
      ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['ln', 'ln('], ['log', 'log('], ['\u221a', 'sqrt('],
      ['sin\u207b\u00b9', 'asin('], ['cos\u207b\u00b9', 'acos('], ['tan\u207b\u00b9', 'atan('], ['e', 'e'], ['\u03c0', 'pi'], ['^', '^'],
      ['7', '7'], ['8', '8'], ['9', '9'], ['(', '('], [')', ')'], ['\u00f7', '/'],
      ['4', '4'], ['5', '5'], ['6', '6'], ['x\u00b2', '^2'], ['n!', '!'], ['\u00d7', '*'],
      ['1', '1'], ['2', '2'], ['3', '3'], ['\u00d710\u207f', '*10^'], ['ans', 'ans'], ['\u2212', '-'],
      ['0', '0'], ['.', '.'], ['\u232b', 'BS'], ['clear', 'CLR'], ['=', 'EQ'], ['+', '+']
    ];
    var keys = el('div', { class: 'keys' }, K.map(function (k) {
      return el('button', { type: 'button', text: k[0], 'aria-label': k[1] === 'BS' ? 'Backspace' : k[1] === 'CLR' ? 'Clear' : k[1] === 'EQ' ? 'Equals' : null, onclick: function () {
        if (k[1] === 'EQ') { run(); } else if (k[1] === 'CLR') { input.value = ''; cerr.textContent = ''; input.focus(); }
        else if (k[1] === 'BS') { var s = input.selectionStart || input.value.length; input.value = input.value.slice(0, s - 1) + input.value.slice(s); input.focus(); input.setSelectionRange(s - 1, s - 1); }
        else { ins(k[1]); }
      } });
    }));
    calcNode = el('div', { class: 'calc' },
      el('div', { class: 'mode' }, el('span', { text: 'Angles:' }), modeBtns),
      screen,
      el('div', { class: 'entry' }, input, el('button', { type: 'button', class: 'primary', text: '=', onclick: run })),
      cerr, keys);
    return calcNode;
  }

  // ------------------------------------------------------------------ grading and the results text
  function gradeOne(o) {
    var it = byId[o.id], a = S.answers[o.id];
    if (!a || a.v === null || a.v === '' || a.v === undefined) { return 'blank'; }
    if (it.type === 'mc') { return a.v === 0 ? 'right' : 'wrong'; }
    try {
      var v = L.evaluate(a.v, { angle: exam().angle });
      var tol = it.ans === 0 ? 1e-6 : it.tol * Math.abs(it.ans);
      return Math.abs(v - it.ans) <= tol + 1e-12 ? 'right' : 'wrong';
    } catch (e) { return 'wrong'; }
  }
  function plain(s) { return String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
  function clip(s, n) { s = plain(s); return s.length > n ? s.slice(0, n - 1) + '\u2026' : s; }
  function browser() {
    var u = navigator.userAgent, b = /Edg\//.test(u) ? 'Edge' : /Chrome\//.test(u) ? 'Chrome' : /Firefox\//.test(u) ? 'Firefox' : /Safari\//.test(u) ? 'Safari' : 'Other browser';
    var os = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : /CrOS/.test(u) ? 'Chromebook' : 'other';
    return b + ' on ' + os;
  }
  function band(pct) {
    return pct >= 75 ? 'Strong (likely ready after focused review)' : pct >= 55 ? 'Close (a few topics to learn)' : pct >= 35 ? 'Partial (a solid course of study needed)' : 'Starting point (most topics are new)';
  }
  function resultsText(partial) {
    if (!S.exam) {
      return { text: ['CREDIT BY EXAM DIAGNOSTIC (v' + C.version + ')', 'Reference: ' + (S.rid || 'none'),
        'Exam: none. The student chose "Not sure yet", so the diagnostic was skipped.', 'Device: ' + browser()].join('\n'), right: 0, total: 0, pct: 0 };
    }
    var ex = exam(), lines = [], res = S.order.map(function (o) { return { o: o, g: gradeOne(o) }; });
    var right = res.filter(function (r) { return r.g === 'right'; }).length, blank = res.filter(function (r) { return r.g === 'blank'; }).length;
    var pct = res.length ? Math.round(100 * right / res.length) : 0;
    lines.push('CREDIT BY EXAM DIAGNOSTIC (v' + C.version + ')');
    lines.push('Result ID: ' + (S.rid || 'none'));
    lines.push('Exam: ' + ex.title);
    if (partial) {
      var where = S.stage === 'rules' ? 'before starting the exam' : S.stage === 'between' ? 'between parts' : S.stage === 'exam' ? 'during ' + ex.parts[S.part].name : S.stage;
      lines.push('STATUS: NOT FINISHED. The student left the page ' + where + '. If they come back and finish, a second row with this Result ID will follow.');
    } else { lines.push('Status: finished'); }
    if (S.order.length) {
      lines.push('Score: ' + right + ' of ' + res.length + ' right (' + pct + '%), ' + blank + ' blank. Readiness: ' + band(pct));
      ex.parts.forEach(function (p, pi) {
        var pr = res.filter(function (r) { return r.o.part === pi; });
        if (!pr.length) { return; }
        var used = S.used[pi] !== undefined ? clock(S.used[pi]) : (pi === S.part && S.deadlines[pi] ? clock(Date.now() - (S.deadlines[pi] - p.minutes * 60000)) : '0:00');
        lines.push(p.name + ' (' + (p.calc ? 'calculator' : 'no calculator') + '): ' + pr.filter(function (r) { return r.g === 'right'; }).length + '/' + pr.length +
          ', time ' + used + ' of ' + p.minutes + ':00' + (S.timedOut.indexOf(pi) >= 0 ? ' (time ran out)' : ''));
      });
      lines.push('Left the page: ' + S.away.n + ' time' + (S.away.n === 1 ? '' : 's') + ', ' + clock(S.away.ms) + ' total');
      lines.push('Started ' + stamp(S.startedAt) + (S.finishedAt ? ', finished ' + stamp(S.finishedAt) : '') + ' (student\u2019s local time). Device: ' + browser());
      lines.push('');
      lines.push('BY TOPIC');
      var topics = [];
      res.forEach(function (r) { var t = byId[r.o.id].t; if (topics.indexOf(t) < 0) { topics.push(t); } });
      topics.forEach(function (t) {
        var tr = res.filter(function (r) { return byId[r.o.id].t === t; });
        lines.push('  ' + (C.topics[t] || t) + ': ' + tr.filter(function (r) { return r.g === 'right'; }).length + '/' + tr.length);
      });
      lines.push('');
      lines.push('QUESTIONS (number, part, id: result, answer, time)');
      res.forEach(function (r, k) {
        var it = byId[r.o.id], a = S.answers[r.o.id], ans;
        if (r.g === 'blank') { ans = 'blank'; }
        else if (it.type === 'mc') { ans = '"' + clip(it.opts[a.v], 50) + '"' + (r.g === 'wrong' ? ' (right: "' + clip(it.opts[0], 50) + '")' : ''); }
        else { ans = '"' + clip(a.v, 30) + '"' + (r.g === 'wrong' ? ' (right: ' + L.fmt(it.ans) + ')' : ''); }
        if (r.g === 'blank' && it.type === 'num') { ans += ' (right: ' + L.fmt(it.ans) + ')'; }
        var extra = [];
        if (a && a.ch) { extra.push('changed ' + a.ch + 'x'); }
        if (S.flags[r.o.id]) { extra.push('flagged'); }
        lines.push('  ' + (k + 1) + ' ' + ex.parts[r.o.part].name + ' ' + it.id + ': ' + r.g.toUpperCase() + ', ' + ans + ', ' + clock(S.time[r.o.id] || 0) + (extra.length ? ', ' + extra.join(', ') : ''));
      });
    }
    return { text: lines.join('\n'), right: right, total: res.length, pct: pct };
  }
  function formBody(partial) {
    var E = C.form.entries, b = new URLSearchParams();
    C.intake.forEach(function (q) {
      var v = S.intake[q.key];
      if (q.type === 'checkbox') { (v || []).forEach(function (x) { b.append(E[q.key], x); }); }
      else if (q.key !== 'notes' || C.form.resultsEntry !== E.notes) { if (v) { b.append(E[q.key], v); } }
    });
    var r = resultsText(partial).text;
    if (C.form.resultsEntry === E.notes) {
      var note = (S.intake.notes || '').trim();
      b.append(E.notes, (note ? note + '\n\n' : '') + '---------- DIAGNOSTIC RESULTS (added automatically) ----------\n' + r);
    } else { b.append(C.form.resultsEntry, r); }
    return b;
  }

  // ------------------------------------------------------------------ finishing, sending, booking
  var sendState = 'idle', redirectTimer = null;
  function finish() {
    S.stage = 'done'; S.finishedAt = Date.now(); panel = null;
    save(); render(); top();
  }
  function send() {
    if (sendState === 'sending') { return; }
    sendState = 'sending'; showDone();
    var body = formBody(false);
    var p = window.CBE_DRYRUN ? new Promise(function (res) { window.CBE_LAST_SEND = body.toString(); setTimeout(res, 300); })
      : fetch(C.form.action, { method: 'POST', mode: 'no-cors', body: body });
    p.then(function () { S.sent = true; save(); sendState = 'sent'; showDone(); },
           function () { sendState = 'failed'; showDone(); });
  }
  function calLink() {
    var ex = exam();
    var q = new URLSearchParams();
    var note = ex ? 'Diagnostic finished: ' + ex.short + '. Result ID ' + S.rid + '.' : 'Not sure which exam yet (no diagnostic taken). Reference ' + S.rid + '.';
    if (S.intake.name) { q.set('name', S.intake.name.trim()); }
    if (S.intake.email) { q.set('email', S.intake.email.trim()); }
    q.set('notes', note);
    q.set('metadata[resultId]', S.rid || '');
    q.set('metadata[exam]', S.exam || 'none');
    return C.calUrl + '?' + q.toString();
  }
  function showDone() {
    document.body.classList.remove('examining', 'panel-open');
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
    if (!S.sent && sendState === 'idle') { send(); return; }
    var ex = exam();
    clear(app);
    var card = el('div', { class: 'card' }, el('p', { class: 'eyebrow', text: ex ? ex.short + ' \u00b7 Result ID ' + S.rid : 'Credit by Exam Coaching' }));
    add(app, card);
    if (!S.sent && sendState === 'sending') {
      add(card, el('h1', { text: 'Sending your results\u2026' }), el('p', { class: 'sub', text: 'This takes a second. Please keep this tab open.' }));
      return;
    }
    if (!S.sent && sendState === 'failed') {
      var r = resultsText(false).text;
      add(card,
        el('h1', { text: 'Your results didn\u2019t send' }),
        el('p', { text: 'The connection may have dropped. Try again, or download your results and email them to Ken at ', html: null },
          el('span', { class: 'addr', text: C.contactEmail }), '.'),
        el('div', { class: 'row' },
          el('button', { class: 'primary', text: 'Try again', onclick: function () { sendState = 'idle'; send(); } }),
          el('button', { text: 'Download results', onclick: function () {
            var blob = new Blob([r], { type: 'text/plain' }), a = document.createElement('a');
            a.href = URL.createObjectURL(blob); a.download = 'Diagnostic Results ' + S.rid + '.txt';
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
          } })),
        el('h2', { text: 'Then book your call' }),
        el('p', null, el('a', { class: 'btn', href: calLink(), text: 'Book a free call with Ken' })));
      return;
    }
    // sent
    var count = el('span', { text: String(C.redirectSeconds) });
    var redirectNote = el('p', { class: 'small' }, 'Taking you to the booking page in ', count, ' seconds. ',
      el('button', { type: 'button', class: 'quiet', style: 'min-height:32px;padding:2px 8px', text: 'Stay on this page', onclick: function () { stopRedirect(); redirectNote.textContent = 'Use the button above when you\u2019re ready.'; } }));
    add(card,
      el('p', { class: 'big-ok', text: ex ? 'Your results are in. Thank you, ' + firstName() + '!' : 'Thanks, ' + firstName() + '! Ken has your answers.' }),
      el('p', { text: ex ? 'Ken has your answers already, so there\u2019s nothing to copy or send. Last step: pick a time for a free 30-minute call to go over what you know, what you\u2019d need to learn, and how long it would take.'
        : 'Since you\u2019re not sure which exam yet, there\u2019s no diagnostic to take. Last step: pick a time for a free 30-minute call, and Ken will help you choose the exam that saves you the most.' }),
      el('div', { class: 'row', style: 'margin:16px 0 8px' }, el('a', { class: 'btn primary', href: calLink(), text: 'Book my free call', onclick: stopRedirect })),
      redirectNote,
      el('p', { class: 'small', style: 'margin-top:22px' }, 'Questions? Email ', el('span', { class: 'addr', text: C.contactEmail }), '.'),
      el('div', { class: 'row', style: 'margin-top:10px' }, el('button', { type: 'button', class: 'quiet', text: 'Start a new diagnostic on this device', onclick: function () {
        stopRedirect(); try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } S = fresh(); sendState = 'idle'; render(); top();
      } })));
    if (!redirectTimer && sendState === 'sent') {
      var n = C.redirectSeconds;
      redirectTimer = setInterval(function () {
        n--; count.textContent = String(n);
        if (n <= 0) { stopRedirect(); if (!window.CBE_DRYRUN) { window.location.href = calLink(); } else { window.CBE_REDIRECTED = calLink(); } }
      }, 1000);
    }
  }
  function stopRedirect() { if (redirectTimer) { clearInterval(redirectTimer); redirectTimer = null; } sendState = 'shown'; }

  // ------------------------------------------------------------------ router
  function render() {
    if (S.stage === 'intake') { showIntake(); }
    else if (S.stage === 'rules') { showRules(); }
    else if (S.stage === 'exam') {
      if (Date.now() >= S.deadlines[S.part]) { S.stage = 'exam'; endPart(true); return; }
      showExam();
    }
    else if (S.stage === 'between') { showBetween(S.timedOut.indexOf(S.part - 1) >= 0); }
    else if (S.stage === 'done') { showDone(); }
  }
  window.CBE_ENGINE = { state: function () { return S; }, byId: byId, draw: draw, gradeOne: gradeOne, resultsText: resultsText, formBody: formBody, calLink: calLink, render: render,
    setState: function (s) { S = s; save(); render(); } };
  render();
})();
