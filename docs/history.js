/* Walk the Dandi March: story map, choices, timeline game. Static, no server. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function toast(m) { var e = $('toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('show'); }, 2600); }
  function addSticker(id) { try { var s = JSON.parse(localStorage.getItem('cg-stickers') || '{}'); s[id] = Date.now(); localStorage.setItem('cg-stickers', JSON.stringify(s)); } catch (e) {} }

  var STOPS = [
    { name: 'Sabarmati Ashram', x: 250, y: 58, when: '12 March 1930, the first day',
      text: 'Gandhiji sets out from his ashram near Ahmedabad with 78 trusted volunteers. In January he wrote to Viceroy Irwin with eleven demands. The one that stirred everyone was the end of the salt tax. Irwin refused, so the march begins.',
      q: 'Why did Gandhiji choose salt?', opts: ['Salt was India\'s biggest export to Britain', 'Everyone, rich or poor, needs salt, yet the British taxed it and banned Indians from making it', 'The march was only about making money from salt'], a: 1,
      why: 'Salt touched every Indian home. A tax on something so basic showed the unfairness of British rule in a way everyone could understand.' },
    { name: 'Villages of Kheda', x: 282, y: 150, when: 'The first week',
      text: 'Crowds gather in every village. Gandhiji speaks about swaraj and asks people to join peacefully. The marchers walk about 10 miles a day in the March heat.',
      q: 'You are a farmer in one of these villages. What do you do?', opts: ['Join the march', 'Give the marchers food and water, and cheer them on', 'Stay at home. The police may come'], a: -1,
      why: 'All three were real choices people made. A movement needs marchers, supporters and quiet sympathisers. Ask at home: what would your family have done?' },
    { name: 'Surat', x: 238, y: 360, when: 'Nearly three weeks in',
      text: 'Newspapers across India, and abroad, report the march every day. People who will never see Gandhiji follow each step.',
      q: 'How did most people in India hear about the march in 1930?', opts: ['Television news', 'Messages on their phones', 'Newspapers and word of mouth'], a: 2,
      why: 'There was no television in India in 1930. Newspapers, pamphlets and people talking spread the news from town to village.' },
    { name: 'Dandi', x: 186, y: 448, when: '6 April 1930, day 25',
      text: 'After 24 days and about 240 miles, the marchers reach the sea at Dandi. Gandhiji makes salt by boiling sea water. With that small act, he breaks the law in public.',
      q: 'Which law did Gandhiji break at Dandi?', opts: ['The law against travelling', 'The salt law', 'A law about the sea coast'], a: 1,
      why: 'Making salt was illegal for Indians. Breaking the law peacefully and openly was the start of the Civil Disobedience Movement.' },
    { name: 'All over India', x: 362, y: 500, when: 'April to May 1930',
      text: 'Thousands break the salt law in different parts of the country. People boycott foreign cloth and picket liquor shops, and peasants refuse to pay taxes. The British arrest leaders, including Gandhiji about a month later.',
      q: 'What did people across India do after Dandi?', opts: ['Asked the British to build more salt factories', 'Stopped all protests', 'Broke salt laws and boycotted foreign cloth'], a: 2,
      why: 'This was civil disobedience: refusing to obey unjust colonial laws, peacefully and in large numbers.' }
  ];
  var S = { at: 0, seen: [true], mode: 'home', tally: {}, picked: {} };

  /* ---------- map ---------- */
  function drawMap() {
    var path = 'M' + STOPS.slice(0, 4).map(function (s) { return s.x + ' ' + s.y; }).join(' L');
    var h = '<rect width="420" height="520" fill="#f3e6c8"/>' +
      '<path d="M0 520 L0 190 Q60 175 120 200 Q175 225 196 280 Q212 330 200 380 Q190 430 160 470 Q140 500 120 520 Z" fill="#a9d4f0"/>' +
      '<text x="40" y="330" font-size="15" fill="#3c6f94" font-weight="700" font-family="Mukta">Arabian Sea</text>' +
      '<text x="88" y="232" font-size="11" fill="#3c6f94" font-family="Mukta">Gulf of Khambhat</text>' +
      '<path d="' + path + '" fill="none" stroke="#8a4b14" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>';
    STOPS.forEach(function (s, i) {
      var open = S.seen[i], cur = i === S.at;
      h += '<g class="stop" tabindex="' + (open ? 0 : -1) + '" role="button" aria-label="' + s.name + '" data-i="' + i + '">' +
        '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + (cur ? 15 : 11) + '" fill="' + (cur ? '#f6c026' : open ? '#8a4b14' : '#fff') + '" stroke="#1c2a55" stroke-width="3"/>' +
        '<text x="' + (s.x + (i >= 3 ? -20 : 20)) + '" y="' + (s.y + 5) + '" font-size="15" font-weight="700" fill="#1c2a55" font-family="Mukta" text-anchor="' + (i >= 3 ? 'end' : 'start') + '">' + s.name + '</text></g>';
    });
    var m = STOPS[S.at];
    h += '<text x="' + m.x + '" y="' + (m.y - 20) + '" font-size="24" text-anchor="middle">🚶</text>';
    $('map').innerHTML = h;
    $('map').querySelectorAll('.stop').forEach(function (g) {
      var go = function () { var i = +g.dataset.i; if (S.seen[i]) { S.at = i; render(); } else toast('Walk there first: answer the question at the current stop.'); };
      g.onclick = go; g.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    });
  }

  /* ---------- story ---------- */
  function drawStory() {
    var s = STOPS[S.at], cls = S.mode === 'class';
    var h = '<div class="when">Stop ' + (S.at + 1) + ' of ' + STOPS.length + ': ' + s.when + '</div><h2>' + s.name + '</h2><p>' + s.text + '</p>' +
      '<p><b>' + (cls ? 'Class vote: ' : '') + s.q + '</b></p><div class="choices">' +
      s.opts.map(function (o, i) { var t = (S.tally[S.at] || {})[i] || 0; return '<button data-o="' + i + '" class="' + (S.picked[S.at] === i ? 'pick' : '') + '">' + (cls ? '<span class="tally">' + t + ' ✋</span>' : '') + o + '</button>'; }).join('') + '</div>' +
      (cls ? '<div class="btns"><button class="btn brand" id="reveal">Reveal the answer</button></div>' : '') + '<div id="sout"></div>';
    $('story').innerHTML = h;
    $('story').querySelectorAll('[data-o]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.o;
        if (cls) { S.tally[S.at] = S.tally[S.at] || {}; S.tally[S.at][i] = (S.tally[S.at][i] || 0) + 1; drawStory(); return; }
        S.picked[S.at] = i; answer(i);
      };
    });
    var rv = $('reveal'); if (rv) rv.onclick = function () { answer(s.a < 0 ? 0 : s.a, true); };
    if (!cls && S.picked[S.at] != null) answer(S.picked[S.at]);
  }
  function answer(i, revealed) {
    var s = STOPS[S.at], ok = s.a < 0 || i === s.a || revealed;
    $('story').querySelectorAll('[data-o]').forEach(function (b) { b.classList.toggle('pick', +b.dataset.o === i && !revealed); });
    var last = S.at === STOPS.length - 1;
    $('sout').innerHTML = (ok ? '<div class="fb ok">' + (s.a < 0 ? 'Good thinking. ' : revealed ? 'Answer: ' + s.opts[s.a] + '. ' : 'Yes! ') + s.why + '</div>' : '<div class="fb no">Not quite. Read the story again and try another answer.</div>') +
      (ok ? '<div class="btns">' + (last ? '<button class="btn primary" id="toTimeline">Now put the freedom struggle in order</button>' : '<button class="btn primary" id="walk">Walk to ' + STOPS[S.at + 1].name + '</button>') + '</div>' : '');
    if (!ok) return;
    if (last) { addSticker('history-dandi'); $('toTimeline').onclick = function () { $('timeline').scrollIntoView({ behavior: 'smooth' }); }; if (!S.done) { S.done = true; toast('Sticker earned: you reached the end of the Dandi March.'); } }
    else $('walk').onclick = function () { S.at++; S.seen[S.at] = true; render(); };
  }
  function render() { drawMap(); drawStory(); }
  function mode(m) { S.mode = m; $('mHome').classList.toggle('on', m === 'home'); $('mClass').classList.toggle('on', m === 'class'); if (m === 'class') toast('Class mode: the teacher taps an option once for each raised hand, then reveals the answer.'); drawStory(); }
  $('mHome').onclick = function () { mode('home'); };
  $('mClass').onclick = function () { mode('class'); };

  /* ---------- timeline game ---------- */
  var EVENTS = [['Jallianwala Bagh massacre', 1919], ['Non-Cooperation Movement begins', 1921], ['Simon Commission arrives in India', 1928], ['Lahore Congress demands Purna Swaraj', 1929], ['Dandi March', 1930], ['Gandhi-Irwin Pact', 1931], ['Quit India Movement', 1942]];
  var placed = [], pool;
  function shuffle() { pool = EVENTS.map(function (e, i) { return i; }); for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; } placed = []; drawT(); $('orderOut').innerHTML = ''; }
  function drawT(checked) {
    $('pool').innerHTML = pool.filter(function (i) { return placed.indexOf(i) < 0; }).map(function (i) { return '<button class="ev" data-e="' + i + '">' + EVENTS[i][0] + '</button>'; }).join('') || '<span class="small">All events placed. Check your order.</span>';
    $('slots').innerHTML = placed.map(function (i, k) { var c = checked ? (i === k ? 'right' : 'wrong') : ''; return '<li><button class="ev ' + c + '" data-p="' + i + '">' + EVENTS[i][0] + (checked ? '<span class="yr">' + EVENTS[i][1] + '</span>' : '') + '</button></li>'; }).join('');
    $('pool').querySelectorAll('[data-e]').forEach(function (b) { b.onclick = function () { placed.push(+b.dataset.e); drawT(); }; });
    $('slots').querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { placed.splice(placed.indexOf(+b.dataset.p), 1); drawT(); $('orderOut').innerHTML = ''; }; });
  }
  $('checkOrder').onclick = function () {
    if (placed.length < EVENTS.length) { $('orderOut').innerHTML = '<div class="fb hint">Place all ' + EVENTS.length + ' events first. ' + (EVENTS.length - placed.length) + ' to go.</div>'; return; }
    var right = placed.filter(function (e, k) { return e === k; }).length;
    drawT(true);
    $('orderOut').innerHTML = right === EVENTS.length ? '<div class="fb ok">All ' + right + ' in the right order. Notice the gaps: the Dandi March came only a few months after the demand for Purna Swaraj.</div>' : '<div class="fb no">' + right + ' of ' + EVENTS.length + ' in the right place. The years are shown now. Tap the red ones to move them.</div>';
    if (right === EVENTS.length) { addSticker('history-timeline'); toast('Sticker earned: timeline master.'); }
  };
  $('resetOrder').onclick = shuffle;

  $('saveOp').onclick = function () {
    var v = $('opinion').value.trim();
    if (!v) { toast('Write one line first.'); return; }
    try { localStorage.setItem('cg-history-note', v); } catch (e) {}
    toast('Saved in your notebook on this device. Your teacher can read it in class.');
  };

  render(); shuffle();
})();
