/* Gram sabha role-play. Static, no server. Facts follow NCERT Class 10 Political Science, "Federalism". */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function toast(m) { var e = $('toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('show'); }, 2800); }
  function addSticker(id) { try { var s = JSON.parse(localStorage.getItem('cg-stickers') || '{}'); s[id] = Date.now(); localStorage.setItem('cg-stickers', JSON.stringify(s)); } catch (e) {} }

  var V = [
    { id: 'water', face: '👩🏽', who: 'Meena, self-help group', ask: 'A water tank', said: 'In summer the women of our lane walk 2 km for water, twice a day. Girls miss school to help. A tank near the houses would give us back hours every day.' },
    { id: 'dam', face: '👨🏽‍🌾', who: 'Ramesh, farmer', ask: 'A check dam', said: 'The stream runs dry by January. A small check dam would hold the monsoon water, so we could grow a rabi crop as well. More harvests mean more work for everyone.' },
    { id: 'toilet', face: '👧🏽', who: 'Priya, Class 10 student', ask: 'School toilets', said: 'The girls\' toilet at our school has been broken for months. Some girls stay home on some days because of it. I want to finish Class 12.' },
    { id: 'road', face: '🧔🏽', who: 'Iqbal, shopkeeper', ask: 'A road to the market', said: 'Every monsoon the road to the market town floods. Farmers cannot sell vegetables, the ambulance cannot reach us, and my shop runs empty.' },
    { id: 'lights', face: '👵🏽', who: 'Sushila, ward member', ask: 'Street lights', said: 'After dark the main lane is pitch black. Older people fall, and women do not feel safe walking home from the bus stop.' }
  ];
  var RESULT = {
    water: 'Women and girls save hours every day, and some girls get back to school. The farmers are still waiting for water in the dry months.',
    dam: 'Farmers can grow a second crop, and there is more work in the village. The women still walk for water in summer.',
    toilet: 'Girls stop missing school, and families notice. The farmers and the shopkeeper are still waiting.',
    road: 'Crops reach the market in the monsoon and the ambulance can get through. The school toilets stay broken another year.',
    lights: 'The lanes are safer at night. People ask why bigger needs, like water, were not chosen first.'
  };
  var heard = {}, mode = 'home', tally = {}, pick = null;

  function drawVoices() {
    $('voices').innerHTML = V.map(function (v) {
      return '<button class="voice' + (heard[v.id] ? ' heard' : '') + '" data-v="' + v.id + '"><div class="face">' + v.face + '</div><b>' + v.who + '</b><br><span class="ask">Wants: ' + v.ask + '</span><div class="said">"' + v.said + '"</div></button>';
    }).join('');
    $('voices').querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { heard[b.dataset.v] = true; drawVoices(); drawProjects(); }; });
    $('voiceIntro').textContent = mode === 'class' ? 'In class: give each person\'s card to a group of students. Each group reads its card aloud and argues for its project for one minute.' : 'Tap each person to hear what they want. A good sarpanch listens to everyone before deciding.';
  }
  function drawProjects() {
    var n = Object.keys(heard).length, cls = mode === 'class';
    if (n < V.length && !cls) { $('projects').innerHTML = '<p class="small">Hear all five villagers first. ' + (V.length - n) + ' still to hear.</p>'; $('decideOut').innerHTML = ''; return; }
    $('projects').innerHTML = V.map(function (v) {
      return '<button data-p="' + v.id + '" class="' + (pick === v.id ? 'pick' : '') + '">' + (cls ? '<span class="tally">' + (tally[v.id] || 0) + ' ✋</span>' : '') + '<b>' + v.ask + '</b> <span class="small">asked by ' + v.who.split(',')[0] + '</span></button>';
    }).join('') + (cls ? '<div class="btns"><button class="btn brand" id="closeVote">Close the vote</button></div>' : '');
    $('projects').querySelectorAll('[data-p]').forEach(function (b) {
      b.onclick = function () {
        if (cls) { tally[b.dataset.p] = (tally[b.dataset.p] || 0) + 1; drawProjects(); return; }
        pick = b.dataset.p; drawProjects(); decide(pick);
      };
    });
    var cv = $('closeVote');
    if (cv) cv.onclick = function () {
      var best = V.map(function (v) { return v.id; }).sort(function (a, b) { return (tally[b] || 0) - (tally[a] || 0); })[0];
      if (!tally[best]) { toast('Count the raised hands first: tap a project once for each vote.'); return; }
      pick = best; decide(best, true);
    };
  }
  function decide(id, byVote) {
    var v = V.filter(function (x) { return x.id === id; })[0];
    $('decideOut').innerHTML = '<div class="callout why" style="margin-top:14px"><b>' + (byVote ? 'The gram sabha voted for ' : 'You chose ') + v.ask.toLowerCase() + '.</b> ' + RESULT[id] + '</div>' +
      '<p><b>Explain your decision to the gram sabha in one or two lines.</b> Who benefits, and what will you tell the people who did not get their project?</p>' +
      '<textarea id="why" rows="3" placeholder="We chose ... because ... Next year we will ..."></textarea>' +
      '<div class="btns"><button class="btn primary" id="saveWhy">Announce the decision</button></div>' +
      '<div class="callout" style="margin-top:12px"><b>Real panchayats also ask for help.</b> A sarpanch can take the other needs to the panchayat samiti and zilla parishad, and apply for state and central government schemes.</div>';
    $('saveWhy').onclick = function () {
      var t = $('why').value.trim();
      if (t.length < 15) { toast('Write a reason the villagers will understand, at least one full sentence.'); return; }
      try { localStorage.setItem('cg-civics-decision', JSON.stringify({ pick: id, why: t })); } catch (e) {}
      toast('Decision announced. It is saved on this device for class discussion.');
      addSticker('civics-sarpanch');
    };
  }

  var QUIZ = [
    ['Who are the members of the gram sabha?', ['All the voters of the village', 'Only the elected panchayat members', 'Only the sarpanch and the government officer'], 0, 'Every adult voter of the village is a member of the gram sabha.'],
    ['What share of seats in local bodies is reserved for women?', ['One-tenth', 'At least one-third', 'None'], 1, 'At least one-third of all positions are reserved for women.'],
    ['Who conducts panchayat and municipal elections?', ['The Prime Minister\'s Office', 'The village school', 'The State Election Commission'], 2, 'Each state has an independent State Election Commission for local body elections.'],
    ['In which year did the Constitution make local government a third tier?', ['1947', '1992', '2005'], 1, 'The constitutional amendment of 1992 made local government more powerful and effective.']
  ];
  var qi = 0, score = 0;
  function drawQuiz() {
    if (qi >= QUIZ.length) {
      $('quiz').innerHTML = '<div class="fb ok">You scored ' + score + ' of ' + QUIZ.length + ' on the first try. ' + (score === QUIZ.length ? 'Shivpur is in good hands.' : 'Read the four tiers again and try once more.') + '</div><div class="btns"><button class="btn outline" id="again">Try the quiz again</button></div>';
      $('again').onclick = function () { qi = 0; score = 0; drawQuiz(); };
      if (score === QUIZ.length) addSticker('civics-quiz');
      return;
    }
    var q = QUIZ[qi], tried = false;
    $('quiz').innerHTML = '<div class="q"><div class="prompt">Question ' + (qi + 1) + ' of ' + QUIZ.length + ': ' + q[0] + '</div><div class="row">' + q[1].map(function (o, i) { return '<button class="opt" data-q="' + i + '">' + o + '</button>'; }).join('') + '</div><div id="qout"></div></div>';
    $('quiz').querySelectorAll('[data-q]').forEach(function (b) {
      b.onclick = function () {
        if (+b.dataset.q === q[2]) {
          if (!tried) score++;
          $('qout').innerHTML = '<div class="fb ok">Correct. ' + q[3] + '</div><div class="btns"><button class="btn primary" id="nq">Next question</button></div>';
          $('nq').onclick = function () { qi++; drawQuiz(); };
        } else { tried = true; $('qout').innerHTML = '<div class="fb no">Not quite. Read the four tiers above and try again.</div>'; }
      };
    });
  }

  function setMode(m) {
    mode = m; $('mHome').classList.toggle('on', m === 'home'); $('mClass').classList.toggle('on', m === 'class');
    if (m === 'class') toast('Class mode: groups play the villagers, then the class votes. Tap a project once for each raised hand.');
    tally = {}; drawVoices(); drawProjects();
  }
  $('mHome').onclick = function () { setMode('home'); };
  $('mClass').onclick = function () { setMode('class'); };
  drawVoices(); drawProjects(); drawQuiz();
})();
