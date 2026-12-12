/* Soil and crop quest. Static, no server. Facts follow NCERT Class 10 Geography, chapters 1 and 4. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function toast(m) { var e = $('toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('show'); }, 2600); }
  function addSticker(id) { try { var s = JSON.parse(localStorage.getItem('cg-stickers') || '{}'); s[id] = Date.now(); localStorage.setItem('cg-stickers', JSON.stringify(s)); } catch (e) {} }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- soil detective ---------- */
  var SOILS = [
    { id: 'alluvial', name: 'Alluvial soil', col: '#c9a978', clue: 'Fine silt and sand laid down by big rivers. Very fertile.' },
    { id: 'black', name: 'Black soil (regur)', col: '#3a3532', clue: 'Made from lava rock. Holds water well and cracks deeply when dry.' },
    { id: 'red', name: 'Red and yellow soil', col: '#b5523a', clue: 'Formed from old rocks in low rainfall. Iron makes it red; it looks yellow when wet.' },
    { id: 'laterite', name: 'Laterite soil', col: '#a0522d', clue: 'Heavy rain washes the goodness out. Needs manure to grow crops well.' },
    { id: 'arid', name: 'Arid soil', col: '#e2c48d', clue: 'Sandy and salty, from red to brown. Grows crops only with irrigation.' },
    { id: 'forest', name: 'Forest soil', col: '#5b6b3a', clue: 'Found on hill and mountain slopes covered with forests.' }
  ];
  var REGIONS = [
    { id: 'black', em: '🌋', name: 'Deccan lava plateau', where: 'Maharashtra, Saurashtra, Malwa, Madhya Pradesh and Chhattisgarh', crops: 'Cotton grows best here. It is often called black cotton soil.' },
    { id: 'alluvial', em: '🌊', name: 'Northern river plains and coastal deltas', where: 'The plains of the Ganga, Indus and Brahmaputra, and the deltas of the Mahanadi, Godavari, Krishna and Kaveri', crops: 'Sugarcane, paddy, wheat, other cereals and pulses.' },
    { id: 'laterite', em: '🌧️', name: 'Hot, very rainy hills', where: 'Karnataka, Kerala, Tamil Nadu, Madhya Pradesh, and the hills of Odisha and Assam', crops: 'With manure: tea and coffee, and cashew nuts on red laterite.' },
    { id: 'red', em: '🪨', name: 'Eastern and southern Deccan, low rainfall', where: 'Odisha, Chhattisgarh, parts of the middle Ganga plain, and the foot of the Western Ghats', crops: 'Millets, pulses and groundnut, with fertiliser and irrigation.' },
    { id: 'arid', em: '🏜️', name: 'Dry western desert', where: 'Mainly western Rajasthan', crops: 'With irrigation, as in western Rajasthan, wheat and other crops can grow.' },
    { id: 'forest', em: '⛰️', name: 'Mountain forests', where: 'Hilly and mountain areas with enough rain for forests, such as the Himalayas', crops: 'Tea, fruit and other crops on the lower, fertile slopes.' }
  ];
  var soilSel = null, matched = {}, soilOrder = shuffle(SOILS);
  function drawSoils() {
    $('samples').innerHTML = soilOrder.map(function (s) {
      return '<button class="sample' + (matched[s.id] ? ' placed' : '') + '" data-s="' + s.id + '"><span class="dirt" style="background:' + s.col + '"></span><b>' + s.name + '</b><br><span class="small">' + s.clue + '</span></button>';
    }).join('');
    $('regions').innerHTML = REGIONS.map(function (r) {
      return '<button class="region' + (matched[r.id] ? ' ok' : '') + '" data-r="' + r.id + '"><span class="em">' + r.em + '</span> <b>' + r.name + '</b><br><span class="small">' + r.where + '</span>' +
        (matched[r.id] ? '<div class="got">' + SOILS.filter(function (s) { return s.id === r.id; })[0].name + '. ' + r.crops + '</div>' : '') + '</button>';
    }).join('');
    $('samples').querySelectorAll('[data-s]').forEach(function (b) {
      b.onclick = function () { if (matched[b.dataset.s]) return; soilSel = b.dataset.s; $('samples').querySelectorAll('.sample').forEach(function (x) { x.classList.toggle('sel', x === b); }); };
    });
    $('regions').querySelectorAll('[data-r]').forEach(function (b) {
      b.onclick = function () {
        if (!soilSel) { toast('Tap a soil sample first.'); return; }
        if (b.dataset.r === soilSel) {
          matched[soilSel] = true; soilSel = null; drawSoils();
          var n = Object.keys(matched).length;
          $('soilOut').innerHTML = n === SOILS.length ? '<div class="fb ok">All six soils matched. Notice how rainfall and rock decide the soil, and the soil decides the crop.</div>' : '';
          if (n === SOILS.length) { addSticker('geo-soils'); toast('Sticker earned: soil detective.'); }
        } else {
          var s = SOILS.filter(function (x) { return x.id === soilSel; })[0];
          $('soilOut').innerHTML = '<div class="fb no">Not here. Read the clue again: ' + s.clue + '</div>';
        }
      };
    });
  }
  drawSoils();

  /* ---------- crop seasons ---------- */
  var CROPS = [['Paddy', 'kharif'], ['Cotton', 'kharif'], ['Maize', 'kharif'], ['Jowar', 'kharif'], ['Groundnut', 'kharif'], ['Soyabean', 'kharif'],
    ['Wheat', 'rabi'], ['Gram', 'rabi'], ['Mustard', 'rabi'], ['Barley', 'rabi'], ['Peas', 'rabi'],
    ['Watermelon', 'zaid'], ['Cucumber', 'zaid'], ['Muskmelon', 'zaid']];
  var BINS = { kharif: ['Kharif', 'Sown with the monsoon (June to July), harvested in September to October.'], rabi: ['Rabi', 'Sown in winter (October to December), harvested in summer (April to June).'], zaid: ['Zaid', 'A short season in summer, between rabi and kharif.'] };
  var cropSel = null, placed = {}, order;
  function resetCrops() { order = shuffle(CROPS.map(function (c, i) { return i; })); placed = {}; cropSel = null; $('cropOut').innerHTML = ''; drawCrops(); }
  function drawCrops(checked) {
    $('cropPool').innerHTML = order.filter(function (i) { return !placed[i]; }).map(function (i) { return '<button class="crop' + (cropSel === i ? ' sel' : '') + '" data-c="' + i + '">' + CROPS[i][0] + '</button>'; }).join('') || '<span class="small">All crops placed. Check your seasons.</span>';
    $('bins').innerHTML = Object.keys(BINS).map(function (k) {
      return '<div class="bin" data-b="' + k + '" role="button" tabindex="0"><h3>' + BINS[k][0] + '</h3><span class="small">' + BINS[k][1] + '</span><div class="chips">' +
        order.filter(function (i) { return placed[i] === k; }).map(function (i) { return '<button class="crop ' + (checked ? (CROPS[i][1] === k ? 'right' : 'wrong') : '') + '" data-back="' + i + '">' + CROPS[i][0] + '</button>'; }).join('') + '</div></div>';
    }).join('');
    $('cropPool').querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { cropSel = +b.dataset.c; drawCrops(); }; });
    $('bins').querySelectorAll('[data-back]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); delete placed[+b.dataset.back]; drawCrops(); }; });
    $('bins').querySelectorAll('[data-b]').forEach(function (b) {
      b.onclick = function () { if (cropSel === null) { toast('Tap a crop first.'); return; } placed[cropSel] = b.dataset.b; cropSel = null; drawCrops(); };
    });
  }
  $('checkCrops').onclick = function () {
    var n = Object.keys(placed).length;
    if (n < CROPS.length) { $('cropOut').innerHTML = '<div class="fb hint">Place all ' + CROPS.length + ' crops first. ' + (CROPS.length - n) + ' to go.</div>'; return; }
    var right = CROPS.filter(function (c, i) { return placed[i] === c[1]; }).length;
    drawCrops(true);
    $('cropOut').innerHTML = right === CROPS.length ? '<div class="fb ok">All ' + right + ' right. Kharif crops need monsoon rain; rabi crops need cool winters.</div>' : '<div class="fb no">' + right + ' of ' + CROPS.length + ' right. Tap a red crop to send it back and try again.</div>';
    if (right === CROPS.length) { addSticker('geo-crops'); toast('Sticker earned: crop calendar.'); }
  };
  $('resetCrops').onclick = resetCrops;
  resetCrops();

  /* ---------- plan a farm ---------- */
  var FARMS = [
    { t: 'A farm on the Deccan plateau', s: 'Your land in Maharashtra has black soil that holds water well. The monsoon has just arrived in June.', opts: ['Wheat', 'Tea', 'Cotton'], a: 2, why: 'Black soil suits cotton, and cotton is a kharif crop sown with the monsoon.' },
    { t: 'A farm on the Punjab plains', s: 'You have rich alluvial soil and canal irrigation. It is November and the weather is turning cool.', opts: ['Paddy', 'Wheat', 'Watermelon'], a: 1, why: 'Wheat is a rabi crop: sown in the cool winter on fertile alluvial soil, harvested in spring.' },
    { t: 'A farm on the hills of Karnataka', s: 'Your slopes get heavy rain and the soil is laterite. You can add manure.', opts: ['Coffee', 'Mustard', 'Cotton'], a: 0, why: 'With manure, laterite soil on rainy hill slopes is good for coffee and tea.' }
  ];
  var fi = 0, mode = 'home', tally = {};
  function drawFarm() {
    var f = FARMS[fi], cls = mode === 'class';
    $('farm').innerHTML = '<div class="when">Plan a farm ' + (fi + 1) + ' of ' + FARMS.length + '</div><h2>' + f.t + '</h2><p>' + f.s + '</p><p><b>' + (cls ? 'Class vote: ' : '') + 'What will you grow?</b></p><div class="choices">' +
      f.opts.map(function (o, i) { return '<button data-o="' + i + '">' + (cls ? '<span class="tally">' + ((tally[fi] || {})[i] || 0) + ' ✋</span>' : '') + o + '</button>'; }).join('') + '</div>' +
      (cls ? '<div class="btns"><button class="btn brand" id="reveal">Reveal the answer</button></div>' : '') + '<div id="fout"></div>';
    $('farm').querySelectorAll('[data-o]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.o;
        if (cls) { tally[fi] = tally[fi] || {}; tally[fi][i] = (tally[fi][i] || 0) + 1; drawFarm(); return; }
        res(i === f.a);
      };
    });
    var r = $('reveal'); if (r) r.onclick = function () { res(true, true); };
  }
  function res(ok, rev) {
    var f = FARMS[fi], last = fi === FARMS.length - 1;
    $('fout').innerHTML = ok ? '<div class="fb ok">' + (rev ? 'Answer: ' + f.opts[f.a] + '. ' : 'Good plan! ') + f.why + '</div><div class="btns">' + (last ? '' : '<button class="btn primary" id="nextFarm">Next farm</button>') + '</div>' : '<div class="fb no">That crop would struggle here. Think about the soil and the season.</div>';
    var n = $('nextFarm'); if (n) n.onclick = function () { fi++; drawFarm(); };
    if (ok && last) { addSticker('geo-farm'); toast('Sticker earned: farm planner.'); }
  }
  function setMode(m) { mode = m; $('mHome').classList.toggle('on', m === 'home'); $('mClass').classList.toggle('on', m === 'class'); if (m === 'class') toast('Class mode: tap once for each raised hand, then reveal the answer.'); drawFarm(); }
  $('mHome').onclick = function () { setMode('home'); };
  $('mClass').onclick = function () { setMode('class'); };
  drawFarm();
})();
