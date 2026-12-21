/* Shared helpers loaded before the question banks: item builders, a small SVG plotter and the math evaluator
   (used by the built-in calculator and by number-answer grading). */
window.CBE = (function () {
  'use strict';
  var items = [];

  // Inside $...$, write < and > as TeX \lt / \gt. The page inserts question text as HTML, where a bare "<x" would start a tag
  // and swallow the rest of the math (for example $-1<x<5$).
  function tex(s) {
    return typeof s !== 'string' ? s : s.replace(/\$[^$]*\$/g, function (m) { return m.replace(/</g, '\\lt ').replace(/>/g, '\\gt '); });
  }

  // Multiple choice: the right answer is written first; the page shuffles the order.
  // c = 1 when the question needs a calculator (it is only drawn into calculator parts).
  function M(id, t, lv, c, q, right, wrong, fig) {
    items.push({ id: id, t: t, lv: lv, c: c, type: 'mc', q: tex(q), opts: [right].concat(wrong).map(tex), fig: fig || null });
  }
  // Number entry: graded within a relative tolerance (default 1%).
  function N(id, t, lv, c, q, ans, unit, tol, fig) {
    items.push({ id: id, t: t, lv: lv, c: c, type: 'num', q: tex(q), ans: ans, unit: unit || '', tol: tol || 0.01, fig: fig || null });
  }

  // ---------------------------------------------------------------- SVG plot for "the graph of f' is shown" questions
  // o: { x:[a,b], y:[c,d], fns:[f, ...], pts:[[x,y,'open'|'closed'], ...], segs:[[x1,y1,x2,y2], ...], label:'y = f\u2032(x)', w, h, xt, yt }
  function plot(o) {
    var W = o.w || 340, H = o.h || 230, pad = 26;
    var x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1];
    function X(x) { return pad + (x - x0) / (x1 - x0) * (W - 2 * pad); }
    function Y(y) { return H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad); }
    var s = ['<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" role="img" aria-label="' + (o.label || 'graph') + '">'];
    var xt = o.xt || 1, yt = o.yt || 1, v;
    for (v = Math.ceil(x0 / xt) * xt; v <= x1 + 1e-9; v += xt) {
      s.push('<line class="grid" x1="' + X(v) + '" y1="' + Y(y0) + '" x2="' + X(v) + '" y2="' + Y(y1) + '"/>');
      if (Math.abs(v) > 1e-9) { s.push('<text class="tick" x="' + X(v) + '" y="' + (Math.min(Math.max(Y(0), pad), H - pad) + 14) + '" text-anchor="middle">' + +v.toFixed(2) + '</text>'); }
    }
    for (v = Math.ceil(y0 / yt) * yt; v <= y1 + 1e-9; v += yt) {
      s.push('<line class="grid" x1="' + X(x0) + '" y1="' + Y(v) + '" x2="' + X(x1) + '" y2="' + Y(v) + '"/>');
      if (Math.abs(v) > 1e-9) { s.push('<text class="tick" x="' + (Math.min(Math.max(X(0), pad), W - pad) - 5) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + +v.toFixed(2) + '</text>'); }
    }
    if (y0 <= 0 && y1 >= 0) { s.push('<line class="axis" x1="' + X(x0) + '" y1="' + Y(0) + '" x2="' + X(x1) + '" y2="' + Y(0) + '"/>'); }
    if (x0 <= 0 && x1 >= 0) { s.push('<line class="axis" x1="' + X(0) + '" y1="' + Y(y0) + '" x2="' + X(0) + '" y2="' + Y(y1) + '"/>'); }
    (o.fns || []).forEach(function (f) {
      var lo = x0, hi = x1, fn = f;
      if (Array.isArray(f)) { fn = f[0]; lo = f[1]; hi = f[2]; }
      var d = '', pen = false, n = 240;
      for (var i = 0; i <= n; i++) {
        var x = lo + (hi - lo) * i / n, y = fn(x);
        if (!isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
        pen = true;
      }
      s.push('<path class="curve" d="' + d + '"/>');
    });
    (o.segs || []).forEach(function (g) { s.push('<line class="curve" x1="' + X(g[0]) + '" y1="' + Y(g[1]) + '" x2="' + X(g[2]) + '" y2="' + Y(g[3]) + '"/>'); });
    (o.pts || []).forEach(function (p) { s.push('<circle class="pt ' + (p[2] || 'closed') + '" cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4"/>'); });
    if (o.label) { s.push('<text class="lbl" x="' + (W - pad) + '" y="' + (pad - 8) + '" text-anchor="end">' + o.label + '</text>'); }
    s.push('</svg>');
    return s.join('');
  }

  // ---------------------------------------------------------------- expression evaluator
  // Accepts 2.5e-3, 3/4, 2pi, sqrt(2), sin 30, 5!, x10^, ×, ÷, −, π, √, ² and ³. Angles in 'deg' or 'rad'.
  var FN = {
    sin: 1, cos: 1, tan: 1, asin: 1, acos: 1, atan: 1, arcsin: 'asin', arccos: 'acos', arctan: 'atan',
    sinh: 1, cosh: 1, tanh: 1, ln: 1, log: 1, sqrt: 1, abs: 1, exp: 1, sec: 1, csc: 1, cot: 1
  };
  var CONST = { pi: Math.PI, e: Math.E };
  function prep(raw) {
    return String(raw).replace(/[−–]/g, '-').replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\*\*/g, '^').replace(/,/g, '')
      .replace(/(\d)\s*[xX]\s*10\s*\^/g, '$1*10^').replace(/\s+/g, ' ').trim();
  }
  function lex(s) {
    var toks = [], i = 0, m;
    while (i < s.length) {
      var ch = s[i];
      if (ch === ' ') { i++; continue; }
      if ((m = /^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(s.slice(i)))) { toks.push({ k: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if ((m = /^[A-Za-z]+/.exec(s.slice(i)))) {
        var w = m[0].toLowerCase(), j = 0;
        while (j < w.length) {        // split runs like "2pisin" or "sqrt" greedily into known names
          var hit = null;
          for (var L = Math.min(6, w.length - j); L > 0; L--) {
            var part = w.substr(j, L);
            if (FN[part] || CONST[part] !== undefined || part === 'ans') { hit = part; break; }
          }
          if (!hit) { throw new Error('Unknown name "' + m[0] + '"'); }
          toks.push(FN[hit] ? { k: 'f', v: typeof FN[hit] === 'string' ? FN[hit] : hit } : hit === 'ans' ? { k: 'ans' } : { k: 'n', v: CONST[hit] });
          j += hit.length;
        }
        i += w.length; continue;
      }
      if ('+-*/^()!'.indexOf(ch) >= 0) { toks.push({ k: ch }); i++; continue; }
      throw new Error('Unexpected "' + ch + '"');
    }
    return toks;
  }
  function fact(n) { if (n < 0 || n !== Math.floor(n) || n > 170) { return NaN; } var r = 1; for (var i = 2; i <= n; i++) { r *= i; } return r; }
  function evaluate(raw, opts) {
    opts = opts || {};
    var deg = opts.angle === 'deg', toks = lex(prep(raw)), i = 0;
    if (!toks.length) { throw new Error('Empty'); }
    function peek() { return toks[i] || { k: 'end' }; }
    function eat(k) { if (peek().k !== k) { throw new Error(k === ')' ? 'Missing )' : 'Expected ' + k); } i++; }
    function starts(t) { return t.k === 'n' || t.k === 'f' || t.k === '(' || t.k === 'ans'; }
    function apply(f, x) {
      var r = deg ? Math.PI / 180 : 1;
      switch (f) {
        case 'sin': return Math.sin(x * r); case 'cos': return Math.cos(x * r); case 'tan': return Math.tan(x * r);
        case 'sec': return 1 / Math.cos(x * r); case 'csc': return 1 / Math.sin(x * r); case 'cot': return 1 / Math.tan(x * r);
        case 'asin': return Math.asin(x) / r; case 'acos': return Math.acos(x) / r; case 'atan': return Math.atan(x) / r;
        case 'ln': return Math.log(x); case 'log': return Math.log10(x); case 'exp': return Math.exp(x);
        default: return Math[f](x);
      }
    }
    function atom() {
      var t = peek();
      if (t.k === 'n') { i++; return t.v; }
      if (t.k === 'ans') { i++; if (opts.ans === undefined) { throw new Error('No answer yet'); } return opts.ans; }
      if (t.k === '(') { i++; var v = expr(); eat(')'); return v; }
      if (t.k === 'f') {
        i++;
        var pw = null;
        if (peek().k === '^') { i++; pw = unary(); }       // sin^2(x)
        var arg = peek().k === '(' ? atom() : unary();
        var out = apply(t.v, arg);
        return pw === null ? out : Math.pow(out, pw);
      }
      throw new Error(t.k === 'end' ? 'Something is missing at the end' : 'Something is missing before "' + t.k + '"');
    }
    function postfix() { var v = atom(); while (peek().k === '!') { i++; v = fact(v); } return v; }
    function power() { var b = postfix(); if (peek().k === '^') { i++; return Math.pow(b, unary()); } return b; }
    function unary() { var t = peek(); if (t.k === '-') { i++; return -unary(); } if (t.k === '+') { i++; return unary(); } return power(); }
    function term() {
      var v = unary();
      for (;;) {
        var t = peek();
        if (t.k === '*') { i++; v *= unary(); } else if (t.k === '/') { i++; v /= unary(); }
        else if (starts(t)) { v *= unary(); } else { return v; }
      }
    }
    function expr() {
      var v = term();
      for (;;) { var t = peek(); if (t.k === '+') { i++; v += term(); } else if (t.k === '-') { i++; v -= term(); } else { return v; } }
    }
    var out = expr();
    if (i < toks.length) { throw new Error(peek().k === ')' ? 'Extra )' : 'Could not read the end'); }
    return out;
  }
  function fmt(v) {
    if (!isFinite(v)) { return isNaN(v) ? 'undefined' : (v > 0 ? '∞' : '−∞'); }
    if (v === 0) { return '0'; }
    var a = Math.abs(v);
    if (a >= 1e10 || a < 1e-6) {
      var e = Math.floor(Math.log10(a)), m = v / Math.pow(10, e);
      if (Math.abs(m) >= 9.9999999995) { m /= 10; e += 1; }
      return +m.toPrecision(10) + ' × 10^' + e;
    }
    return String(+v.toPrecision(10));
  }

  // Simpson's rule, used by the banks to compute calculator answers from the same numbers the question shows.
  function simp(f, a, b, n) {
    n = n || 2000; var h = (b - a) / n, s = f(a) + f(b);
    for (var i = 1; i < n; i++) { s += (i % 2 ? 4 : 2) * f(a + i * h); }
    return s * h / 3;
  }

  return { items: items, M: M, N: N, plot: plot, evaluate: evaluate, fmt: fmt, simp: simp };
})();
