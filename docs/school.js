(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function toast(m) { var e = $('toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('show'); }, 2400); }
  var VIEWS = ['teacher', 'parent', 'principal', 'chain'];
  function show() {
    var v = location.hash.replace('#', ''); if (VIEWS.indexOf(v) < 0) v = 'teacher';
    VIEWS.forEach(function (x) { $('v-' + x).hidden = x !== v; });
    document.querySelectorAll('[data-v]').forEach(function (b) { b.classList.toggle(b.tagName === 'A' ? 'on' : 'on', b.dataset.v === v); });
  }
  $('tabs').onclick = function (e) { var b = e.target.closest('button'); if (b) location.hash = b.dataset.v; };
  window.addEventListener('hashchange', show);

  /* ---------- teacher ---------- */
  var MIS = [
    ['Sign error when removing brackets, e.g. x − (8 − x) written as x − 8 − x', 41],
    ['Checks the answer in one equation only', 33],
    ['Mixes up parallel lines (no solution) and the same line (infinitely many)', 27],
    ['Multiplies only one side of an equation during elimination', 18]
  ];
  $('mis').innerHTML = MIS.map(function (m) {
    return '<div class="bar" style="grid-template-columns:1fr 90px 44px"><span>' + m[0] + '</span><div class="track"><i style="width:' + m[1] * 2 + '%;background:var(--bad)"></i></div><b>' + m[1] + '%</b></div>';
  }).join('');
  var ST = [['Understand', 92], ['Visualise', 84], ['Solve', 71], ['Practise', 66], ['Revise', 58], ['Apply', 44]];
  $('stagebars').innerHTML = ST.map(function (s) {
    var c = s[1] >= 75 ? 'var(--ok)' : s[1] >= 55 ? 'var(--warn)' : 'var(--bad)';
    return '<div class="bar"><span>' + s[0] + '</span><div class="track"><i style="width:' + s[1] + '%;background:' + c + '"></i></div><b>' + s[1] + '%</b></div>';
  }).join('');
  $('assign').onclick = function () { toast('Demo: 5 revision questions on elimination set for 10-B, due Monday.'); };

  var NAMES = ['Aarav Patil', 'Diya Kulkarni', 'Vihaan Shinde', 'Ananya Joshi', 'Reyansh More', 'Saanvi Deshmukh', 'Ishaan Pawar', 'Myra Jadhav', 'Kabir Gaikwad', 'Anika Salunkhe', 'Arjun Kale', 'Kiara Bhosale'];
  var SC = [72, 88, 41, 93, 55, 79, 38, 84, 62, 47, 90, 68];
  var rows = NAMES.map(function (n, i) { return { n: n, s: SC[i], m: 8 + (i * 7) % 15, w: MIS[i % 4][0].split(',')[0] }; });
  try {
    var mine = JSON.parse(localStorage.getItem('cg-demo-lesson') || 'null');
    if (mine && mine.answers) {
      var a = Object.keys(mine.answers), ok = a.filter(function (k) { return mine.answers[k] === 'ok'; }).length;
      if (a.length) rows.unshift({ n: 'You (this device)', s: Math.round(100 * ok / a.length), m: '-', w: ok === a.length ? 'No mistakes so far' : 'From your practice answers', me: true });
    }
  } catch (e) {}
  rows.sort(function (a, b) { return a.me ? -1 : b.me ? 1 : a.s - b.s; });
  $('students').innerHTML = '<table class="t"><tr><th>Student</th><th>Understanding</th><th>Status</th><th>Min/day</th><th>Main difficulty</th><th></th></tr>' +
    rows.map(function (r) {
      var p = r.s >= 75 ? '<span class="pill ok">On track</span>' : r.s >= 55 ? '<span class="pill warn">Partly there</span>' : '<span class="pill bad">Needs help</span>';
      return '<tr' + (r.me ? ' style="background:#f2f3ff"' : '') + '><td><b>' + r.n + '</b></td><td>' + r.s + '%</td><td>' + p + '</td><td>' + r.m + '</td><td class="small">' + r.w + '</td><td><button class="btn outline" style="padding:5px 10px;font-size:.85rem" data-n="' + r.n + '">Set</button></td></tr>';
    }).join('') + '</table>';
  $('students').onclick = function (e) { var b = e.target.closest('button'); if (b) toast('Demo: extra practice set for ' + b.dataset.n + '.'); };

  /* ---------- parent ---------- */
  var MSG = {
    en: '<b>Aarav · Class 10-B · Maths</b>This week Aarav learnt how two equations can share one answer. He solved 13 of 18 practice questions correctly. 👏<br><br><b>Try at home (5 min)</b>Ask him: "2 samosas and 1 juice cost ₹70, and 1 samosa and 2 juices cost ₹50. What does each cost?"<br><br><b>Status</b>On track 🟢 · about 14 minutes a day',
    hi: '<b>आरव · कक्षा 10-B · गणित</b>इस सप्ताह आरव ने सीखा कि दो समीकरणों का एक ही हल कैसे हो सकता है। उसने 18 में से 13 अभ्यास प्रश्न सही हल किए। 👏<br><br><b>घर पर करें (5 मिनट)</b>उससे पूछें: "2 समोसे और 1 जूस ₹70 के, और 1 समोसा और 2 जूस ₹50 के। हर एक का दाम क्या है?"<br><br><b>स्थिति</b>सही दिशा में 🟢 · रोज़ लगभग 14 मिनट',
    mr: '<b>आरव · इयत्ता 10-B · गणित</b>या आठवड्यात आरव दोन समीकरणांचे एकच उत्तर कसे असू शकते हे शिकला. त्याने 18 पैकी 13 सरावाचे प्रश्न बरोबर सोडवले. 👏<br><br><b>घरी करून पाहा (5 मिनिटे)</b>त्याला विचारा: "2 सामोसे आणि 1 ज्यूस ₹70 ला, आणि 1 सामोसा आणि 2 ज्यूस ₹50 ला. प्रत्येकाची किंमत किती?"<br><br><b>स्थिती</b>योग्य मार्गावर 🟢 · दररोज सुमारे 14 मिनिटे'
  };
  function pm(l) { $('pmsg').innerHTML = '<div class="msg">' + MSG[l] + '</div><div class="msg small">Reply 1 for the solution · Reply 2 to talk to the teacher</div>'; }
  $('plang').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); }); pm(b.dataset.l); };
  pm('en');

  /* ---------- principal heatmap ---------- */
  var TOP = ['Real Numbers', 'Polynomials', 'Linear Equations', 'Quadratic Eq.', 'AP', 'Triangles', 'Coord. Geometry', 'Trigonometry'];
  var SEC = { '10-A': [86, 78, 74, 61, 80, 52, null, null], '10-B': [82, 71, 71, 58, 77, 48, null, null], '10-C': [79, 66, 63, 49, 72, 41, null, null] };
  var col = function (v) { return v == null ? '#c7ccd8' : v >= 75 ? '#1f9d6b' : v >= 55 ? '#d98b0b' : '#d64545'; };
  $('heat').innerHTML = '<tr><th>Section</th>' + TOP.map(function (t) { return '<th>' + t + '</th>'; }).join('') + '</tr>' +
    Object.keys(SEC).map(function (s) {
      return '<tr><td><b>' + s + '</b></td>' + SEC[s].map(function (v) { return '<td class="c" style="background:' + col(v) + '">' + (v == null ? 'not yet' : v + '%') + '</td>'; }).join('') + '</tr>';
    }).join('');

  /* ---------- chain ---------- */
  var BR = [
    { n: 'Badlapur', tag: 'Pilot', st: 412, u: 71, s: 'live' },
    { n: 'Branch 2', tag: 'Phase 2', st: 0, u: null, s: 'setup' },
    { n: 'Branch 3', tag: 'Phase 2', st: 0, u: null, s: 'setup' }
  ];
  function drawBr() {
    $('branches').innerHTML = BR.map(function (b) {
      return '<div class="card"><span class="tag ' + (b.s === 'live' ? 'live' : 'next') + '">' + b.tag + '</span><h3>' + b.n + '</h3>' +
        (b.s === 'live' ? '<p>' + b.st + ' active students · ' + b.u + '% average understanding</p><p class="small">Library edition 0.6 · 9 teachers</p>'
          : '<p class="small">Setup checklist:</p><ul class="ticks" style="margin:4px 0"><li>Branch admin account</li><li>Sections and timetable imported</li><li style="opacity:.55">Teacher onboarding (1 session)</li><li style="opacity:.55">Parent consent notes sent</li></ul>') + '</div>';
    }).join('');
  }
  $('addBranch').onclick = function () { BR.push({ n: 'Branch ' + (BR.length + 1), tag: 'New', s: 'setup' }); drawBr(); toast('Demo: new branch created with the shared library already in place.'); };
  drawBr();
  show();
})();
