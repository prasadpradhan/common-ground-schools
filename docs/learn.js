/* Common Ground lesson demo: static, no server. Content comes from window.TOPIC (edition 0.6.0). */
(function () {
  'use strict';
  var T = window.TOPIC;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var L = {
    en: { understand: 'Understand', visualise: 'Visualise', solve: 'Solve', practise: 'Practise', revise: 'Revise', apply: 'Apply',
          next: 'Next', prev: 'Previous', check: 'Check', hint: 'Hint', progress: 'Progress' },
    hi: { understand: 'समझें', visualise: 'चित्र में देखें', solve: 'हल करें', practise: 'अभ्यास करें', revise: 'दोहराएँ', apply: 'उपयोग करें',
          next: 'आगे', prev: 'पीछे', check: 'जाँचें', hint: 'संकेत', progress: 'प्रगति' },
    mr: { understand: 'समजून घ्या', visualise: 'आकृतीत पाहा', solve: 'सोडवा', practise: 'सराव करा', revise: 'उजळणी', apply: 'वापरा',
          next: 'पुढे', prev: 'मागे', check: 'तपासा', hint: 'सूचना', progress: 'प्रगती' }
  };
  var STAGES = ['understand', 'visualise', 'solve', 'practise', 'revise', 'apply'];
  var state = { stage: 0, depth: 'school', track: 'standard', lang: 'en', done: {}, answers: {} };
  try { var saved = JSON.parse(localStorage.getItem('cg-demo-lesson') || '{}'); state.done = saved.done || {}; state.answers = saved.answers || {}; } catch (e) {}
  function save() { try { localStorage.setItem('cg-demo-lesson', JSON.stringify({ done: state.done, answers: state.answers, at: Date.now() })); } catch (e) {} }
  function t(k) { return (L[state.lang] || L.en)[k] || L.en[k]; }
  function toast(msg) { var el = $('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('show'); }, 2200); }

  $('objectives').textContent = 'You will learn to: ' + T.chapter.objectives.map(function (o) { return o.charAt(0).toLowerCase() + o.slice(1); }).join('; ') + '.';

  /* ---------- stage nav ---------- */
  function renderNav() {
    $('stages').innerHTML = STAGES.map(function (s, i) {
      return '<button data-i="' + i + '" class="' + (i === state.stage ? 'on ' : '') + (state.done[s] ? 'done' : '') + '">' + (i + 1) + '. ' + t(s) + '</button>';
    }).join('');
    $('prev').textContent = t('prev'); $('next').textContent = t('next');
    $('prev').disabled = state.stage === 0; $('next').disabled = state.stage === STAGES.length - 1;
    var n = STAGES.filter(function (s) { return state.done[s]; }).length;
    $('prog').style.width = Math.round(100 * n / STAGES.length) + '%';
    $('progLabel').textContent = t('progress') + ': ' + n + ' / ' + STAGES.length;
  }
  $('stages').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  $('prev').onclick = function () { go(state.stage - 1); };
  $('next').onclick = function () { state.done[STAGES[state.stage]] = true; save(); go(state.stage + 1); };
  $('stage').addEventListener('click', function () { if (state.stage === STAGES.length - 1 && !state.done.apply && state.answers['apply-1'] === 'ok') { state.done.apply = true; save(); renderNav(); toast('Sticker earned: Pair of Linear Equations.'); } });
  $('depth').onchange = function () { state.depth = this.value; render(); };
  $('track').onchange = function () { state.track = this.value; render(); };
  $('lang').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    state.lang = b.dataset.l;
    [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); });
    render();
    if (state.lang !== 'en') toast('Hindi and Marathi labels are a preview. Full lesson translation comes after teacher review.');
  });
  function go(i) { state.stage = Math.max(0, Math.min(STAGES.length - 1, i)); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  function render() {
    renderNav();
    var s = STAGES[state.stage];
    var el = $('stage');
    el.innerHTML = ({ understand: understand, visualise: visualise, solve: solve, practise: practise, revise: revise, apply: apply })[s]();
    if (s === 'visualise') initGraph();
    if (s === 'solve') initMethods();
    if (s === 'practise' || s === 'apply') initQuestions();
    if (s === 'revise') initRevise();
  }

  /* ---------- Understand ---------- */
  function understand() {
    var d = T.chapter.depths[state.depth];
    var html = '<div class="panel"><div class="eyebrow" >' + esc(d.label) + ': ' + esc(d.descriptor) + '</div>' +
      '<h2>Two rules, one answer</h2><p>' + esc(d.intro) + '</p>' +
      '<div class="callout real"><b>Real life:</b> In a shop, 2 notebooks and 1 pen cost ₹70, and 1 notebook and 2 pens cost ₹50. One rule alone cannot tell you both prices. Together they give exactly one answer: a notebook costs ₹30 and a pen costs ₹10.</div></div>';
    d.steps.forEach(function (st) {
      html += '<div class="panel"><div class="eyebrow" >' + esc(st.eyebrow || '') + '</div><h2>' + esc(st.title) + '</h2>' +
        '<p><b>' + esc(st.lead) + '</b></p><p>' + esc(st.explain) + '</p>' +
        (st.real ? '<div class="callout real"><b>Real life:</b> ' + esc(st.real) + '</div>' : '') +
        (st.why ? '<details><summary style="cursor:pointer;font-weight:700;color:var(--ok)">Why does this work?</summary><div class="callout why">' + esc(st.why) + '</div></details>' : '') +
        (st.hint ? '<details style="margin-top:6px"><summary style="cursor:pointer;font-weight:700;color:#a55f00">' + t('hint') + '</summary><div class="callout">' + esc(st.hint) + '</div></details>' : '') +
        '</div>';
    });
    return html;
  }

  /* ---------- Visualise: interactive graph ---------- */
  var G = { a1: 1, b1: 1, c1: 8, a2: 1, b2: -1, c2: 2, probe: 2 };
  var PRESETS = {
    one: { a1: 1, b1: 1, c1: 8, a2: 1, b2: -1, c2: 2, label: 'Meet at one point' },
    none: { a1: 1, b1: 1, c1: 8, a2: 1, b2: 1, c2: 5, label: 'Parallel lines' },
    many: { a1: 1, b1: 1, c1: 8, a2: 2, b2: 2, c2: 16, label: 'Same line' }
  };
  function visualise() {
    function row(k, lab, min, max) { return '<div class="row"><span>' + lab + '</span><input type="range" min="' + min + '" max="' + max + '" step="1" data-k="' + k + '" value="' + G[k] + '"><b id="v' + k + '">' + G[k] + '</b></div>'; }
    return '<div class="panel"><h2>Move the lines yourself</h2><p>Each equation is a straight line. The point where the lines cross satisfies <b>both</b> equations. Change the numbers and watch what happens.</p>' +
      '<div class="two"><div><svg class="graph" id="svg" viewBox="0 0 440 440" role="img" aria-label="Graph of two lines"></svg></div><div>' +
      '<div class="eq l1" id="e1"></div><div class="eq l2" id="e2"></div>' +
      '<div class="method-tabs" style="margin-top:10px">' + Object.keys(PRESETS).map(function (k) { return '<button data-p="' + k + '">' + PRESETS[k].label + '</button>'; }).join('') + '</div>' +
      '<div class="sliders"><b style="color:#3b4cca">Line 1: a₁x + b₁y = c₁</b>' + row('a1', 'a₁', -5, 5) + row('b1', 'b₁', -5, 5) + row('c1', 'c₁', -20, 20) +
      '<b style="color:#e2632a">Line 2: a₂x + b₂y = c₂</b>' + row('a2', 'a₂', -5, 5) + row('b2', 'b₂', -5, 5) + row('c2', 'c₂', -20, 20) +
      '<b>Probe: drag along x</b>' + row('probe', 'x =', -2, 12) + '</div>' +
      '<div id="probeOut" class="small" style="margin-top:6px"></div><div id="res" class="result"></div>' +
      '</div></div></div>' +
      '<div class="panel"><h2>What the coefficients tell you</h2><div class="tbl"><table class="t"><tr><th>Compare</th><th>Lines</th><th>Solutions</th></tr>' +
      '<tr><td>a₁/a₂ ≠ b₁/b₂</td><td>Intersect</td><td>Exactly one</td></tr><tr><td>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</td><td>Parallel</td><td>None</td></tr><tr><td>a₁/a₂ = b₁/b₂ = c₁/c₂</td><td>Coincident (same line)</td><td>Infinitely many</td></tr></table></div></div>';
  }
  function fmtEq(a, b, c) {
    var s = '';
    if (a) s += (a === 1 ? '' : a === -1 ? '−' : String(a).replace('-', '−')) + 'x';
    if (b) s += (s ? (b > 0 ? ' + ' : ' − ') : (b < 0 ? '−' : '')) + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'y';
    if (!s) s = '0';
    return s + ' = ' + String(c).replace('-', '−');
  }
  function frac(n) { var r = Math.round(n * 100) / 100; return String(r).replace('-', '−'); }
  function initGraph() {
    var panel = $('stage');
    panel.querySelectorAll('input[type=range]').forEach(function (inp) {
      inp.oninput = function () { G[this.dataset.k] = +this.value; $('v' + this.dataset.k).textContent = this.value; draw(); };
    });
    panel.querySelectorAll('[data-p]').forEach(function (b) {
      b.onclick = function () { var p = PRESETS[b.dataset.p]; Object.keys(p).forEach(function (k) { if (k !== 'label') G[k] = p[k]; }); render(); };
    });
    draw();
  }
  function draw() {
    var min = -2, max = 12, W = 440, pad = 30, sc = (W - 2 * pad) / (max - min);
    var X = function (x) { return pad + (x - min) * sc; }, Y = function (y) { return W - pad - (y - min) * sc; };
    var h = '';
    for (var i = min; i <= max; i++) {
      h += '<line x1="' + X(i) + '" y1="' + Y(min) + '" x2="' + X(i) + '" y2="' + Y(max) + '" stroke="' + (i === 0 ? '#16213a' : '#e8ebf3') + '" stroke-width="' + (i === 0 ? 1.4 : 1) + '"/>';
      h += '<line x1="' + X(min) + '" y1="' + Y(i) + '" x2="' + X(max) + '" y2="' + Y(i) + '" stroke="' + (i === 0 ? '#16213a' : '#e8ebf3') + '" stroke-width="' + (i === 0 ? 1.4 : 1) + '"/>';
      if (i % 2 === 0 && i !== 0) { h += '<text x="' + X(i) + '" y="' + (Y(0) + 14) + '" font-size="10" text-anchor="middle" fill="#4a5672">' + i + '</text><text x="' + (X(0) - 6) + '" y="' + (Y(i) + 3) + '" font-size="10" text-anchor="end" fill="#4a5672">' + i + '</text>'; }
    }
    h += '<text x="' + (X(max) - 4) + '" y="' + (Y(0) - 6) + '" font-size="12" font-weight="700" text-anchor="end">x</text><text x="' + (X(0) + 8) + '" y="' + (Y(max) + 12) + '" font-size="12" font-weight="700">y</text>';
    function line(a, b, c, col) {
      if (!a && !b) return '';
      var p1, p2;
      if (b) { p1 = [min - 5, (c - a * (min - 5)) / b]; p2 = [max + 5, (c - a * (max + 5)) / b]; } else { p1 = [c / a, min - 5]; p2 = [c / a, max + 5]; }
      return '<line x1="' + X(p1[0]) + '" y1="' + Y(p1[1]) + '" x2="' + X(p2[0]) + '" y2="' + Y(p2[1]) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>';
    }
    h += '<clipPath id="cp"><rect x="' + pad + '" y="' + pad + '" width="' + (W - 2 * pad) + '" height="' + (W - 2 * pad) + '"/></clipPath><g clip-path="url(#cp)">';
    h += line(G.a1, G.b1, G.c1, '#3b4cca') + line(G.a2, G.b2, G.c2, '#e2632a');
    // probe
    h += '<line x1="' + X(G.probe) + '" y1="' + Y(min) + '" x2="' + X(G.probe) + '" y2="' + Y(max) + '" stroke="#16213a" stroke-dasharray="4 4" opacity=".5"/>';
    var py1 = G.b1 ? (G.c1 - G.a1 * G.probe) / G.b1 : null, py2 = G.b2 ? (G.c2 - G.a2 * G.probe) / G.b2 : null;
    if (py1 !== null) h += '<circle cx="' + X(G.probe) + '" cy="' + Y(py1) + '" r="6" fill="#3b4cca"/>';
    if (py2 !== null) h += '<circle cx="' + X(G.probe) + '" cy="' + Y(py2) + '" r="6" fill="#e2632a"/>';
    var D = G.a1 * G.b2 - G.a2 * G.b1, res = $('res'), sol = null;
    if (D !== 0) {
      sol = [(G.c1 * G.b2 - G.c2 * G.b1) / D, (G.a1 * G.c2 - G.a2 * G.c1) / D];
      h += '<circle cx="' + X(sol[0]) + '" cy="' + Y(sol[1]) + '" r="9" fill="#1f9d6b" stroke="#fff" stroke-width="3"/>';
    }
    h += '</g>';
    $('svg').innerHTML = h;
    $('e1').textContent = 'Line 1:  ' + fmtEq(G.a1, G.b1, G.c1);
    $('e2').textContent = 'Line 2:  ' + fmtEq(G.a2, G.b2, G.c2);
    $('probeOut').innerHTML = 'At x = ' + G.probe + ': line 1 gives y = <b style="color:#3b4cca">' + (py1 === null ? '(vertical line)' : frac(py1)) + '</b>, line 2 gives y = <b style="color:#e2632a">' + (py2 === null ? '(vertical line)' : frac(py2)) + '</b>' + (py1 !== null && py2 !== null && Math.abs(py1 - py2) < 1e-9 ? ' → <b style="color:#1f9d6b">they agree!</b>' : '');
    if ((!G.a1 && !G.b1) || (!G.a2 && !G.b2)) { res.className = 'result none'; res.textContent = 'One equation has no x or y term, so it is not a line. Change a coefficient.'; return; }
    if (sol) { res.className = 'result one'; res.textContent = 'The lines intersect: exactly one solution, x = ' + frac(sol[0]) + ', y = ' + frac(sol[1]) + '.'; }
    else if (G.a1 * G.c2 === G.a2 * G.c1 && G.b1 * G.c2 === G.b2 * G.c1) { res.className = 'result many'; res.textContent = 'Coincident: both equations describe the same line, so there are infinitely many solutions.'; }
    else { res.className = 'result none'; res.textContent = 'Parallel: the lines never meet, so there is no solution.'; }
  }

  /* ---------- Solve: worked methods ---------- */
  var curMethod = 0, curStep = 0;
  function solve() {
    return '<div class="panel"><h2>Three ways to solve the same pair</h2><p>All three methods give the same answer. Reveal one step at a time and try to predict the next step before you click.</p>' +
      '<div class="method-tabs" id="mtabs">' + T.methods.map(function (m, i) { return '<button data-m="' + i + '">' + esc(m.label) + '</button>'; }).join('') + '</div>' +
      '<div id="mbody"></div></div>';
  }
  function initMethods() {
    $('mtabs').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; curMethod = +b.dataset.m; curStep = 0; drawMethod(); };
    drawMethod();
  }
  function drawMethod() {
    var m = T.methods[curMethod];
    [].forEach.call($('mtabs').children, function (b, i) { b.classList.toggle('on', i === curMethod); });
    var steps = m.example.steps, h = '<p class="small">' + esc(m.subtitle) + '. Example: <span class="eq" style="font-size:1rem">' + esc(m.example.equations.join(',   ')) + '</span></p>';
    for (var i = 0; i <= curStep && i < steps.length; i++) {
      var s = steps[i];
      h += '<div class="stepcard"><b>' + (i + 1) + '. ' + esc(s.heading) + '</b><div class="eq">' + esc(s.equation) + '</div><div class="small">' + esc(s.why) + '</div></div>';
    }
    h += curStep < steps.length - 1 ? '<button class="btn brand" id="mnext">Show next step (' + (curStep + 2) + ' of ' + steps.length + ')</button>' :
      '<div class="result one">Answer: x = ' + m.example.solution.x + ', y = ' + m.example.solution.y + '. Check it in both equations before you write it down.</div>';
    $('mbody').innerHTML = h;
    var nb = $('mnext'); if (nb) nb.onclick = function () { curStep++; drawMethod(); };
  }

  /* ---------- Practise / Apply ---------- */
  function pool() {
    return T.questions.filter(function (q) { return q.depth === state.depth && (q.track === 'both' || q.track === state.track); });
  }
  function qHtml(q) {
    var body;
    if (q.kind === 'choice') body = '<div class="row">' + q.options.map(function (o) { return '<button class="opt" data-o="' + esc(o.id) + '">' + esc(o.label || o.text) + '</button>'; }).join('') + '</div>';
    else body = '<div class="row"><input type="text" inputmode="' + (q.kind === 'pair' ? 'text' : 'decimal') + '" placeholder="' + (q.kind === 'pair' ? 'x, y   e.g. 5, 3' : 'number') + '" style="width:170px"></div>';
    var prev = state.answers[q.id];
    return '<div class="q" data-q="' + esc(q.id) + '"><div class="prompt">' + esc(q.prompt) + '</div>' + body +
      '<div class="row" style="margin-top:10px"><button class="btn brand chk" style="padding:8px 16px">' + t('check') + '</button><button class="btn outline hnt" style="padding:8px 16px">' + t('hint') + '</button>' +
      (prev ? '<span class="pill ' + (prev === 'ok' ? 'ok' : 'warn') + '">' + (prev === 'ok' ? 'Answered correctly before' : 'Try again') + '</span>' : '') + '</div><div class="out"></div></div>';
  }
  function practise() {
    var qs = pool();
    return '<div class="panel"><h2>Practise</h2><p>' + qs.length + ' questions for the <b>' + esc(T.chapter.depths[state.depth].label) + '</b> depth on the <b>' + (state.track === 'basic' ? 'Basic (241)' : 'Standard (041)') + '</b> track. You get a hint first, then the reason behind the answer.</p>' +
      '<div id="score" class="small"></div>' + qs.map(qHtml).join('') + '</div>';
  }
  function apply() {
    var q = { id: 'apply-1', kind: 'pair', prompt: 'A school canteen sells samosas and juice. 2 samosas and 1 juice cost ₹70. 1 samosa and 2 juices cost ₹50. Find the price of one samosa (x) and one juice (y).', answer: [30, 10],
      hint: 'Write two equations: 2x + y = 70 and x + 2y = 50. Multiply the second by 2 and subtract.', why: '2(x + 2y) − (2x + y) = 100 − 70, so 3y = 30 and y = 10. Then 2x + 10 = 70, so x = 30. Check: 30 + 20 = 50 ✓' };
    T._apply = q;
    return '<div class="panel"><h2>Apply it to a new situation</h2><p>No step-by-step help here. Turn the words into two equations, solve them, and check your answer.</p>' + qHtml(q) +
      '<div class="callout why" style="margin-top:16px"><b>Think about it:</b> what changes if the canteen offers a combo of 1 samosa and 1 juice for ₹40? Is that price consistent with your answer?</div></div>';
  }
  function findQ(id) { return id === 'apply-1' ? T._apply : T.questions.filter(function (q) { return q.id === id; })[0]; }
  function parseNums(s) { return (String(s).match(/-?\d+(\.\d+)?/g) || []).map(Number); }
  function initQuestions() {
    updateScore();
    $('stage').querySelectorAll('.q').forEach(function (box) {
      var q = findQ(box.dataset.q), out = box.querySelector('.out'), picked = null;
      box.querySelectorAll('.opt').forEach(function (b) { b.onclick = function () { picked = b.dataset.o; box.querySelectorAll('.opt').forEach(function (x) { x.classList.toggle('sel', x === b); }); }; });
      box.querySelector('.hnt').onclick = function () { out.innerHTML = '<div class="fb hint">' + t('hint') + ': ' + esc(q.hint) + '</div>'; };
      box.querySelector('.chk').onclick = function () {
        var ok;
        if (q.kind === 'choice') { if (!picked) { out.innerHTML = '<div class="fb hint">Choose an option first.</div>'; return; } ok = picked === q.answer; }
        else {
          var n = parseNums(box.querySelector('input').value);
          if (!n.length) { out.innerHTML = '<div class="fb hint">Type your answer first.</div>'; return; }
          ok = q.kind === 'pair' ? (n.length >= 2 && n[0] === q.answer[0] && n[1] === q.answer[1]) : n[0] === q.answer;
        }
        state.answers[q.id] = ok ? 'ok' : 'no'; save(); updateScore();
        out.innerHTML = ok ? '<div class="fb ok">Correct. ' + esc(q.why) + '</div>' :
          '<div class="fb no">Not yet. ' + esc(q.hint) + ' Try once more.' + '</div><details style="margin-top:6px"><summary style="cursor:pointer;font-weight:700">Show the reason</summary><div class="callout why">' + esc(q.why) + '</div></details>';
      };
    });
  }
  function updateScore() {
    var el = $('score'); if (!el) return;
    var qs = pool(), ok = qs.filter(function (q) { return state.answers[q.id] === 'ok'; }).length;
    el.textContent = 'Correct so far: ' + ok + ' of ' + qs.length + '. Your teacher sees topic-level progress, not every keystroke.';
  }

  /* ---------- Revise ---------- */
  var CARDS = [
    ['What does the solution of a pair of linear equations mean?', 'A pair (x, y) that makes both equations true at the same time: the point where the two lines meet.'],
    ['When do two lines have no common solution?', 'When they are parallel and distinct: a₁/a₂ = b₁/b₂ ≠ c₁/c₂.'],
    ['When are there infinitely many solutions?', 'When both equations describe the same line: a₁/a₂ = b₁/b₂ = c₁/c₂.'],
    ['What is the first step of elimination?', 'Make the coefficients of one variable equal (or opposite), then add or subtract the equations to remove it.'],
    ['What must you always do at the end?', 'Substitute your x and y into both original equations to check them.']
  ];
  function revise() {
    return '<div class="panel"><h2>Revise from memory</h2><p>Answer each question in your head first, then tap the card to check. Recalling without looking helps you remember longer.</p><div class="grid g2" id="cards">' +
      CARDS.map(function (c, i) { return '<div class="card" data-c="' + i + '" style="cursor:pointer;min-height:120px"><div class="eyebrow" >Card ' + (i + 1) + ': tap to flip</div><h3>' + esc(c[0]) + '</h3><p class="ans" hidden>' + esc(c[1]) + '</p></div>'; }).join('') + '</div></div>';
  }
  function initRevise() {
    $('cards').onclick = function (e) { var c = e.target.closest('.card'); if (!c) return; var a = c.querySelector('.ans'); a.hidden = !a.hidden; c.style.background = a.hidden ? '' : '#f4fbf7'; };
  }

  render();
})();
