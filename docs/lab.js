/* Virtual chemistry lab. Static, no server. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function toast(m) { var e = $('toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('show'); }, 2600); }

  /* ---------- elements 1-36: [Z, symbol, name, group, period, category] ---------- */
  var RAW = [[1,'H','Hydrogen',1,1,'nonmetal'],[2,'He','Helium',18,1,'noble'],[3,'Li','Lithium',1,2,'alkali'],[4,'Be','Beryllium',2,2,'earth'],[5,'B','Boron',13,2,'metalloid'],[6,'C','Carbon',14,2,'nonmetal'],[7,'N','Nitrogen',15,2,'nonmetal'],[8,'O','Oxygen',16,2,'nonmetal'],[9,'F','Fluorine',17,2,'halogen'],[10,'Ne','Neon',18,2,'noble'],
    [11,'Na','Sodium',1,3,'alkali'],[12,'Mg','Magnesium',2,3,'earth'],[13,'Al','Aluminium',13,3,'post'],[14,'Si','Silicon',14,3,'metalloid'],[15,'P','Phosphorus',15,3,'nonmetal'],[16,'S','Sulphur',16,3,'nonmetal'],[17,'Cl','Chlorine',17,3,'halogen'],[18,'Ar','Argon',18,3,'noble'],
    [19,'K','Potassium',1,4,'alkali'],[20,'Ca','Calcium',2,4,'earth'],[21,'Sc','Scandium',3,4,'transition'],[22,'Ti','Titanium',4,4,'transition'],[23,'V','Vanadium',5,4,'transition'],[24,'Cr','Chromium',6,4,'transition'],[25,'Mn','Manganese',7,4,'transition'],[26,'Fe','Iron',8,4,'transition'],[27,'Co','Cobalt',9,4,'transition'],[28,'Ni','Nickel',10,4,'transition'],[29,'Cu','Copper',11,4,'transition'],[30,'Zn','Zinc',12,4,'transition'],[31,'Ga','Gallium',13,4,'post'],[32,'Ge','Germanium',14,4,'metalloid'],[33,'As','Arsenic',15,4,'metalloid'],[34,'Se','Selenium',16,4,'nonmetal'],[35,'Br','Bromine',17,4,'halogen'],[36,'Kr','Krypton',18,4,'noble']];
  var CAT = { nonmetal: 'Non-metal', noble: 'Noble gas', alkali: 'Alkali metal', earth: 'Alkaline earth metal', transition: 'Transition metal', post: 'Other metal', metalloid: 'Metalloid', halogen: 'Halogen' };
  var FACTS = {
    H: ['Gas', 'The lightest element. It burns with a "pop" and makes water.'],
    He: ['Gas', 'Fills party balloons. Its outer shell is full, so it does not react.'],
    C: ['Solid', 'Found as coal, graphite (pencil lead) and diamond. All living things are built on carbon.'],
    N: ['Gas', 'About 78% of the air you breathe. Plants need it to grow.'],
    O: ['Gas', 'About 21% of air. Things need oxygen to burn, and so do we.'],
    Ne: ['Gas', 'Glows red-orange in neon signs. It does not react.'],
    Na: ['Solid', 'A metal so soft you can cut it with a knife. It is stored in kerosene because it reacts with air and water.'],
    Mg: ['Solid', 'A ribbon of magnesium burns with a dazzling white light.'],
    Al: ['Solid', 'Light and does not rust easily. Used in foil, cans and aircraft.'],
    S: ['Solid', 'A yellow non-metal. It burns with a blue flame.'],
    Cl: ['Gas', 'A greenish-yellow poisonous gas. Used in small amounts to make drinking water safe.'],
    Ar: ['Gas', 'Fills electric bulbs so the filament does not burn away. It does not react.'],
    K: ['Solid', 'Even more reactive than sodium. Stored in kerosene too.'],
    Ca: ['Solid', 'Gives strength to bones and teeth. Calcium compounds make chalk and marble.'],
    Fe: ['Solid', 'The metal of nails, rails and bridges. It rusts in moist air.'],
    Cu: ['Solid', 'A reddish-brown metal used in electric wires. It turns green or black over time.'],
    Zn: ['Solid', 'Coats iron to stop rusting (galvanising). Used in dry-cell batteries.']
  };
  var ACTIVE = Object.keys(FACTS);
  var SOL = {
    H2O: { name: 'Water', f: 'H₂O', col: '#bfe3ff', fact: 'Water. Reactive metals like sodium react with it.' },
    CuSO4: { name: 'Copper sulphate solution', f: 'CuSO₄', col: '#4f8df0', fact: 'A blue solution. A more reactive metal can push the copper out of it.' },
    HCl: { name: 'Dilute hydrochloric acid', f: 'HCl', col: '#e9f7e4', fact: 'A dilute acid. Many metals react with it and give off hydrogen gas.' }
  };
  var ATOM = { H: '#ffffff', C: '#444b5a', N: '#4c6ef5', O: '#ff5c5c', Na: '#a974ff', Mg: '#3fbf6a', Al: '#c5cbd6', S: '#ffd93b', Cl: '#5fe08a', K: '#c08bff', Ca: '#9ad0c5', Fe: '#d9803d', Cu: '#d58c56', Zn: '#8ca6c9' };

  /* ---------- reactions: key = sorted ids joined by + ---------- */
  var R = {
    'Cl+Na': { need: 'heat', eq: '2Na + Cl₂ → 2NaCl', type: 'Combination', mol: [['Na', 1], ['Cl', 1]], name: 'Sodium chloride (table salt)', see: 'A bright yellow flame, and a white solid forms.', life: 'The salt in your food is sodium chloride.', col: '#ffffff', fx: 'flame', danger: true },
    'Mg+O': { need: 'heat', eq: '2Mg + O₂ → 2MgO', type: 'Combination', mol: [['Mg', 1], ['O', 1]], name: 'Magnesium oxide', see: 'A dazzling white light. White powder is left behind.', life: 'Used in fireworks and flares for the bright white light.', col: '#f4f4f4', fx: 'flash', danger: true },
    'H+O': { need: 'splint', eq: '2H₂ + O₂ → 2H₂O', type: 'Combination', mol: [['H', 2], ['O', 1]], name: 'Water', see: 'A loud "pop", and tiny drops of water appear.', life: 'Rockets burn hydrogen and oxygen. The exhaust is water.', col: '#bfe3ff', fx: 'flash', danger: true },
    'C+O': { need: 'heat', eq: 'C + O₂ → CO₂', type: 'Combination', mol: [['C', 1], ['O', 2]], name: 'Carbon dioxide', see: 'The carbon glows red. A colourless gas forms, which turns lime water milky.', life: 'Burning coal and charcoal gives carbon dioxide.', col: '#e8edf4', fx: 'flame' },
    'O+S': { need: 'heat', eq: 'S + O₂ → SO₂', type: 'Combination', mol: [['S', 1], ['O', 2]], name: 'Sulphur dioxide', see: 'A blue flame and a gas with a choking smell. Never smell it directly.', life: 'Sulphur dioxide from factories causes acid rain.', col: '#eef0d0', fx: 'flame', danger: true },
    'Cu+O': { need: 'heat', eq: '2Cu + O₂ → 2CuO', type: 'Combination (oxidation)', mol: [['Cu', 1], ['O', 1]], name: 'Copper(II) oxide', see: 'The brown copper turns black on the surface.', life: 'Why old copper vessels darken.', col: '#3a3330', fx: 'flame' },
    'Ca+O': { need: 'heat', eq: '2Ca + O₂ → 2CaO', type: 'Combination', mol: [['Ca', 1], ['O', 1]], name: 'Calcium oxide (quicklime)', see: 'It burns with a brick-red flame and leaves a white solid.', life: 'Quicklime is used to make cement and whitewash.', col: '#fafafa', fx: 'flame' },
    'Al+O': { need: 'heat', eq: '4Al + 3O₂ → 2Al₂O₃', type: 'Combination', mol: [['Al', 2], ['O', 3]], name: 'Aluminium oxide', see: 'Aluminium powder burns brightly and leaves a white solid.', life: 'A thin oxide layer protects aluminium utensils from corrosion.', col: '#f4f4f4', fx: 'flash' },
    'Fe+S': { need: 'heat', eq: 'Fe + S → FeS', type: 'Combination', mol: [['Fe', 1], ['S', 1]], name: 'Iron(II) sulphide', see: 'The mixture glows red even after you stop heating. A black solid forms.', life: 'A magnet can pull iron out of the mixture before heating, but not after: a new substance has formed.', col: '#2f2b2a', fx: 'flame' },
    'H+N': { need: 'heat', eq: 'N₂ + 3H₂ ⇌ 2NH₃', type: 'Combination (reversible)', mol: [['N', 1], ['H', 3]], name: 'Ammonia', see: 'Only a little ammonia forms. Factories need high pressure and an iron catalyst.', life: 'The Haber process makes ammonia for fertilisers that grow much of the world\'s food.', col: '#eef4ff', fx: 'bubbles' },
    'Cl+H': { need: 'heat', eq: 'H₂ + Cl₂ → 2HCl', type: 'Combination', mol: [['H', 1], ['Cl', 1]], name: 'Hydrogen chloride', see: 'The gases react in sunlight or heat. Dissolved in water, it becomes hydrochloric acid.', life: 'Your stomach makes dilute hydrochloric acid to digest food.', col: '#e9f7e4', fx: 'flash', danger: true },
    'H2O+Na': { need: 'none', eq: '2Na + 2H₂O → 2NaOH + H₂', type: 'Displacement', mol: [['Na', 1], ['O', 1], ['H', 1]], name: 'Sodium hydroxide + hydrogen gas', see: 'The sodium fizzes, races around on the water and may catch fire.', life: 'This is why sodium is stored in kerosene, away from water.', col: '#d9ecff', fx: 'bubbles', h2: true, danger: true },
    'H2O+K': { need: 'none', eq: '2K + 2H₂O → 2KOH + H₂', type: 'Displacement', mol: [['K', 1], ['O', 1], ['H', 1]], name: 'Potassium hydroxide + hydrogen gas', see: 'Even faster than sodium. The hydrogen catches fire with a lilac flame.', life: 'Potassium is the most reactive metal in this lab.', col: '#e6dcff', fx: 'flame', h2: true, danger: true },
    'Ca+H2O': { need: 'none', eq: 'Ca + 2H₂O → Ca(OH)₂ + H₂', type: 'Displacement', mol: [['Ca', 1], ['O', 2], ['H', 2]], name: 'Calcium hydroxide + hydrogen gas', see: 'Gentle bubbling. The calcium floats because bubbles of hydrogen stick to it.', life: 'Calcium hydroxide is slaked lime, used in whitewash.', col: '#f2f6f6', fx: 'bubbles', h2: true },
    'CuSO4+Fe': { need: 'wait', eq: 'Fe + CuSO₄ → FeSO₄ + Cu', type: 'Displacement', mol: [['Fe', 1], ['S', 1], ['O', 4]], name: 'Iron sulphate + copper', see: 'The blue solution turns pale green. A brown coat of copper forms on the iron.', life: 'Iron is more reactive than copper, so it pushes copper out of its compound.', col: '#b9d9a8', fx: 'coat' },
    'CuSO4+Zn': { need: 'wait', eq: 'Zn + CuSO₄ → ZnSO₄ + Cu', type: 'Displacement', mol: [['Zn', 1], ['S', 1], ['O', 4]], name: 'Zinc sulphate + copper', see: 'The blue colour fades and brown copper settles on the zinc.', life: 'Zinc is more reactive than copper.', col: '#eef3f6', fx: 'coat' },
    'HCl+Zn': { need: 'none', eq: 'Zn + 2HCl → ZnCl₂ + H₂', type: 'Displacement', mol: [['Zn', 1], ['Cl', 2]], name: 'Zinc chloride + hydrogen gas', see: 'Bubbles of gas rise from the zinc.', life: 'A common school way to make hydrogen.', col: '#e9f7e4', fx: 'bubbles', h2: true },
    'HCl+Mg': { need: 'none', eq: 'Mg + 2HCl → MgCl₂ + H₂', type: 'Displacement', mol: [['Mg', 1], ['Cl', 2]], name: 'Magnesium chloride + hydrogen gas', see: 'Fast fizzing, and the test tube gets warm.', life: 'Magnesium is more reactive than zinc, so it fizzes faster.', col: '#e9f7e4', fx: 'bubbles', h2: true },
    'Fe+HCl': { need: 'none', eq: 'Fe + 2HCl → FeCl₂ + H₂', type: 'Displacement', mol: [['Fe', 1], ['Cl', 2]], name: 'Iron(II) chloride + hydrogen gas', see: 'Slow bubbling. The solution turns pale green.', life: 'Iron is less reactive than zinc, so it bubbles more slowly.', col: '#d8efc8', fx: 'bubbles', h2: true }
  };
  var NOREACT = {
    'C+H': 'Carbon and hydrogen do not simply combine in a school lab. In nature they form hydrocarbons such as methane (CH₄), the main gas in natural gas, made over millions of years from buried living things.',
    'Cu+HCl': 'No bubbles. Copper is less reactive than hydrogen, so it cannot push hydrogen out of the acid. Look up the reactivity series.',
    'CuSO4+Cu': 'Nothing happens. A metal cannot push itself out of its own compound.',
    'Cl+Na_cold': ''
  };
  var NOBLE = ['He', 'Ne', 'Ar', 'Kr'];

  /* ---------- state ---------- */
  var S = { mode: 'guided', sel: null, beaker: [], reacted: null, exp: 0, step: 0, found: {}, quiz: null };
  try { S.found = JSON.parse(localStorage.getItem('cg-lab-found') || '{}'); } catch (e) {}
  function saveFound() { try { localStorage.setItem('cg-lab-found', JSON.stringify(S.found)); } catch (e) {} }
  function addSticker(id) { try { var s = JSON.parse(localStorage.getItem('cg-stickers') || '{}'); s[id] = Date.now(); localStorage.setItem('cg-stickers', JSON.stringify(s)); } catch (e) {} }

  /* ---------- periodic table ---------- */
  var pt = $('ptable');
  RAW.forEach(function (e) {
    var d = document.createElement('div'), on = ACTIVE.indexOf(e[1]) >= 0;
    d.className = 'el c-' + e[5] + (on ? '' : ' off');
    d.style.gridColumn = e[3]; d.style.gridRow = e[4];
    d.innerHTML = '<small>' + e[0] + '</small>' + e[1];
    d.dataset.id = e[1];
    d.title = e[2] + (on ? '' : ' (not in this lab yet)');
    if (on) { d.tabIndex = 0; d.setAttribute('role', 'button'); d.setAttribute('aria-label', e[2]); }
    pt.appendChild(d);
  });
  $('legend').innerHTML = Object.keys(CAT).map(function (k) { return '<span><i class="c-' + k + '"></i>' + CAT[k] + '</span>'; }).join('');
  $('bottles').innerHTML = Object.keys(SOL).map(function (k) { return '<div class="bottle" data-id="' + k + '" tabindex="0" role="button"><i style="background:' + SOL[k].col + '"></i>' + SOL[k].f + ' <span class="small">' + SOL[k].name + '</span></div>'; }).join('');

  function label(id) { return SOL[id] ? SOL[id].f : id; }
  function nameOf(id) { if (SOL[id]) return SOL[id].name; var e = RAW.filter(function (r) { return r[1] === id; })[0]; return e ? e[2] : id; }
  function select(id) {
    S.sel = id;
    document.querySelectorAll('.el.sel').forEach(function (x) { x.classList.remove('sel'); });
    var tile = pt.querySelector('[data-id="' + id + '"]'); if (tile) tile.classList.add('sel');
    var html;
    if (SOL[id]) html = '<div class="sym" style="background:' + SOL[id].col + ';font-size:1.1rem">' + SOL[id].f + '</div><h3>' + SOL[id].name + '</h3><p>' + SOL[id].fact + '</p>';
    else {
      var e = RAW.filter(function (r) { return r[1] === id; })[0], f = FACTS[id];
      html = '<div class="sym c-' + e[5] + '">' + id + '</div><h3>' + e[2] + '</h3><p class="small">Atomic number ' + e[0] + ', group ' + e[3] + ', period ' + e[4] + '. ' + CAT[e[5]] + ', ' + f[0].toLowerCase() + ' at room temperature.</p><p>' + f[1] + '</p>';
    }
    $('info').innerHTML = html + '<div class="btns" style="margin-top:8px;clear:both"><button class="btn brand" id="addSel">Add ' + label(id) + ' to beaker</button></div>';
    $('addSel').onclick = function () { add(id); };
    check();
  }

  /* ---------- drag and drop (pointer events) + tap ---------- */
  var drag = null, drop = $('drop');
  function startDrag(ev, id, srcEl) {
    drag = { id: id, x: ev.clientX, y: ev.clientY, moved: false, src: srcEl };
  }
  document.addEventListener('pointerdown', function (ev) {
    var t = ev.target.closest('.el:not(.off), .bottle'); if (!t) return;
    startDrag(ev, t.dataset.id, t);
  });
  document.addEventListener('pointermove', function (ev) {
    if (!drag) return;
    if (!drag.moved && Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) > 8) {
      drag.moved = true;
      drag.g = drag.src.cloneNode(true); drag.g.classList.add('ghost'); drag.g.style.width = drag.src.offsetWidth + 'px'; document.body.appendChild(drag.g);
    }
    if (drag.moved) {
      ev.preventDefault();
      drag.g.style.left = ev.clientX + 'px'; drag.g.style.top = ev.clientY + 'px';
      var r = drop.getBoundingClientRect(), over = ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom;
      drop.classList.toggle('drop-on', over); drag.over = over;
    }
  }, { passive: false });
  document.addEventListener('pointerup', function () {
    if (!drag) return;
    if (drag.moved) { drag.g.remove(); drop.classList.remove('drop-on'); if (drag.over) add(drag.id); }
    else select(drag.id);
    drag = null;
  });
  document.addEventListener('keydown', function (ev) {
    var t = ev.target.closest && ev.target.closest('.el:not(.off), .bottle');
    if (t && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); select(t.dataset.id); }
  });

  /* ---------- beaker ---------- */
  var liquid = $('liquid'), fx = $('fx');
  function setLiquid(col, level) { liquid.setAttribute('y', 258 - level); liquid.setAttribute('height', level); liquid.setAttribute('fill', col); }
  function drawBeaker() {
    $('contents').innerHTML = S.beaker.length ? S.beaker.map(function (id) { return '<span class="chip">' + label(id) + ' <span class="small">' + nameOf(id) + '</span></span>'; }).join('') : '<span class="small">Empty beaker. Drop up to two substances here.</span>';
    if (!S.reacted) {
      var sol = S.beaker.filter(function (id) { return SOL[id]; })[0];
      setLiquid(sol ? SOL[sol].col : '#e8f0fb', sol ? 120 : (S.beaker.length ? 26 : 0));
      fx.innerHTML = S.beaker.filter(function (id) { return !SOL[id]; }).map(function (id, i) {
        return '<circle cx="' + (105 + i * 50) + '" cy="' + (sol ? 200 : 236) + '" r="16" fill="' + (ATOM[id] || '#ccc') + '" stroke="#1c2a55" stroke-width="2"/><text x="' + (105 + i * 50) + '" y="' + (sol ? 205 : 241) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1c2a55">' + id + '</text>';
      }).join('');
    }
  }
  function add(id) {
    if (S.reacted) { toast('Wash the beaker first to start a new experiment.'); return; }
    if (S.beaker.indexOf(id) >= 0) { toast(label(id) + ' is already in the beaker.'); return; }
    if (S.beaker.length >= 2) { toast('Two substances at a time. Wash the beaker to start again.'); return; }
    S.beaker.push(id); drawBeaker(); $('observe').innerHTML = '';
    if (S.beaker.length === 2) {
      var r = R[key()];
      if (r && r.need === 'none') setTimeout(function () { react(r); }, 350);
    }
    check();
  }
  function key() { return S.beaker.slice().sort().join('+'); }
  function act(a) {
    if (a === 'clear') { S.beaker = []; S.reacted = null; $('flame').setAttribute('opacity', 0); drop.classList.remove('hot'); drawBeaker(); $('observe').innerHTML = ''; check(); return; }
    if (a === 'heat') { $('flame').setAttribute('opacity', 1); drop.classList.add('hot'); setTimeout(function () { $('flame').setAttribute('opacity', 0); drop.classList.remove('hot'); }, 1800); }
    S.lastAction = a;
    if (S.reacted) {
      if (a === 'splint' && S.reacted.h2) { obs('<b>Pop!</b> The gas burns with a pop sound. That proves it is hydrogen.', ''); S.popped = true; flash(); check(); return; }
      toast('The reaction has already happened. Wash the beaker to try something new.'); return;
    }
    if (!S.beaker.length) { obs('The beaker is empty. Add something from the periodic table or the solutions shelf first.', 'none'); return; }
    if (S.beaker.length === 1) { obs('Only ' + nameOf(S.beaker[0]) + ' is in the beaker. Add a second substance to see if they react.', 'none'); return; }
    var k = key(), r = R[k];
    var noble = S.beaker.filter(function (id) { return NOBLE.indexOf(id) >= 0; })[0];
    if (noble) { obs('<b>No reaction.</b> ' + nameOf(noble) + ' is a noble gas. Its outer shell of electrons is full, so it does not need to react with anything.', 'none'); explored(k, false); return; }
    if (r) {
      if (r.need === a || r.need === 'none') react(r);
      else obs('Nothing yet. ' + ({ heat: 'This pair needs energy. Try heating it.', splint: 'These gases are mixed but need a spark. Try the burning splint.', wait: 'This reaction is slow. Try waiting.' })[r.need], 'none');
      check(); return;
    }
    obs('<b>No reaction here.</b> ' + (NOREACT[k] || 'These two do not react in our school lab. Hint: metals (left side) often combine with non-metals (right side), and reactive metals react with water or acid.'), 'none');
    explored(k, false); check();
  }
  document.querySelectorAll('.tool').forEach(function (b) { b.onclick = function () { act(b.dataset.a); }; });

  function flash() {
    var f = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    f.setAttribute('x', 0); f.setAttribute('y', 0); f.setAttribute('width', 260); f.setAttribute('height', 280); f.setAttribute('fill', '#fff8c4'); f.setAttribute('class', 'flash');
    fx.appendChild(f); setTimeout(function () { f.remove(); }, 1300);
  }
  function react(r) {
    S.reacted = r;
    var sol = S.beaker.some(function (id) { return SOL[id]; });
    setLiquid(r.col, sol ? 120 : 40);
    var h = '';
    if (r.fx === 'bubbles' || r.h2) for (var i = 0; i < 14; i++) h += '<circle class="bub" cx="' + (60 + Math.random() * 140) + '" cy="' + (230 + Math.random() * 20) + '" r="' + (3 + Math.random() * 5) + '" fill="#fff" stroke="#1c2a55" stroke-width="1" style="animation-delay:' + (Math.random() * 1.5).toFixed(2) + 's"/>';
    if (r.fx === 'coat') h += '<rect x="118" y="60" width="24" height="190" rx="6" fill="#9b5a2e" stroke="#1c2a55" stroke-width="2"/>';
    h += '<g>' + r.mol.map(function (m, i) { return '<circle cx="' + (100 + i * 30) + '" cy="' + (sol ? 170 : 226) + '" r="14" fill="' + (ATOM[m[0]] || '#ccc') + '" stroke="#1c2a55" stroke-width="2"/>'; }).join('') + '</g>';
    fx.innerHTML = h;
    if (r.fx === 'flash' || r.fx === 'flame') flash();
    obs('<span class="type">' + r.type + ' reaction</span><div class="eqn">' + r.eq + '</div><div class="molecule">' + r.mol.map(function (m) { return '<span class="atom" style="background:' + (ATOM[m[0]] || '#ccc') + '">' + m[0] + (m[1] > 1 ? '<sub>' + m[1] + '</sub>' : '') + '</span>'; }).join('') + '<b style="margin-left:16px">' + r.name + '</b></div>' +
      '<p><b>What you see:</b> ' + r.see + '</p><p><b>In real life:</b> ' + r.life + '</p>' + (r.danger ? '<p class="small" style="color:#a42a46"><b>Safety:</b> dangerous outside a supervised lab. Never try this at home.</p>' : ''), r.danger ? '' : '');
    explored(key(), true);
    check();
  }
  function obs(html, cls) { $('observe').innerHTML = '<div class="obs ' + (cls || '') + '">' + html + '</div>'; }
  function explored(k, ok) {
    if (!ok || S.found[k]) { drawBook(); return; }
    S.found[k] = 1; saveFound(); drawBook();
    if (S.mode === 'explore') toast('New reaction found! ' + Object.keys(S.found).length + ' of ' + Object.keys(R).length + ' in your lab book.');
  }

  /* ---------- guided experiments ---------- */
  var has = function (id) { return S.beaker.indexOf(id) >= 0; };
  var EXP = [
    { t: 'Make table salt', d: 'Combine a soft metal with a poisonous gas.', steps: [
      ['Tap Na in the periodic table and read about sodium', function () { return S.sel === 'Na' || has('Na'); }],
      ['Drag sodium (Na) into the beaker', function () { return has('Na'); }],
      ['Add chlorine (Cl)', function () { return has('Cl'); }],
      ['Heat the beaker', function () { return S.reacted === R['Cl+Na']; }]],
      quiz: ['Sodium has a valency of 1 and chlorine has a valency of 1. What is the formula of table salt?', ['NaCl', 'NaCl₂', 'Na₂Cl'], 0, 'One sodium joins one chlorine, so the formula is NaCl.'] },
    { t: 'Burn a magnesium ribbon', d: 'The CBSE Class 10 opening activity, without the burnt fingers.', steps: [
      ['Pick magnesium (Mg)', function () { return S.sel === 'Mg' || has('Mg'); }],
      ['Put magnesium in the beaker', function () { return has('Mg'); }],
      ['Add oxygen (O)', function () { return has('O'); }],
      ['Heat it and watch the light', function () { return S.reacted === R['Mg+O']; }]],
      quiz: ['Two substances join to make one new substance. What type of reaction is this?', ['Combination', 'Decomposition', 'Displacement'], 0, 'Magnesium and oxygen combine into one product, magnesium oxide.'] },
    { t: 'Iron nail in copper sulphate', d: 'Watch a blue solution turn green.', steps: [
      ['Pour copper sulphate solution (CuSO₄) from the shelf', function () { return has('CuSO4'); }],
      ['Drop in iron (Fe)', function () { return has('Fe'); }],
      ['Wait 15 minutes', function () { return S.reacted === R['CuSO4+Fe']; }]],
      quiz: ['Why did the copper come out of the solution?', ['Iron is more reactive than copper', 'Copper is more reactive than iron', 'Heat pushed it out'], 0, 'A more reactive metal displaces a less reactive one from its compound.'] },
    { t: 'Zinc, acid and the pop test', d: 'Make a gas, then prove what it is.', steps: [
      ['Pour dilute hydrochloric acid (HCl)', function () { return has('HCl'); }],
      ['Add zinc (Zn) and watch the bubbles', function () { return S.reacted === R['HCl+Zn']; }],
      ['Bring a burning splint to the mouth of the beaker', function () { return S.popped && S.reacted === R['HCl+Zn']; }]],
      quiz: ['The gas burned with a pop. Which gas was it?', ['Hydrogen', 'Oxygen', 'Carbon dioxide'], 0, 'Hydrogen burns with a pop sound. That is the test for hydrogen.'] }
  ];
  function drawGuide() {
    var g = $('guide');
    if (S.mode === 'explore') {
      g.innerHTML = '<h3>Free explore</h3><p class="small">Mix any two substances, then try heating, stirring, waiting or a burning splint. Each new reaction goes into your lab book. Try sodium with water, or carbon with hydrogen.</p>';
      return;
    }
    var e = EXP[S.exp], steps = e.steps, h = '<h3>Guided experiment</h3><div class="exp-pick">' + EXP.map(function (x, i) { return '<button data-x="' + i + '" class="' + (i === S.exp ? 'on' : '') + '"><b>' + x.t + '</b><span class="small">' + x.d + '</span></button>'; }).join('') + '</div><ol class="steps-list">';
    steps.forEach(function (s, i) { h += '<li class="' + (i < S.step ? 'done' : i === S.step ? 'now' : '') + '">' + s[0] + '</li>'; });
    h += '</ol>';
    if (S.step >= steps.length) {
      var q = e.quiz;
      h += '<div class="q" style="border-color:var(--pencil)"><div class="prompt">Check yourself: ' + q[0] + '</div><div class="row">' + q[1].map(function (o, i) { return '<button class="opt" data-q="' + i + '">' + o + '</button>'; }).join('') + '</div><div id="qout"></div></div>';
    }
    g.innerHTML = h;
    g.querySelectorAll('[data-x]').forEach(function (b) { b.onclick = function () { S.exp = +b.dataset.x; S.step = 0; act('clear'); }; });
    g.querySelectorAll('[data-q]').forEach(function (b) {
      b.onclick = function () {
        var ok = +b.dataset.q === e.quiz[2];
        $('qout').innerHTML = ok ? '<div class="fb ok">Correct! ' + e.quiz[3] + ' You earned a lab sticker. ⭐</div>' : '<div class="fb no">Not quite. Think about what you saw, and try again.</div>';
        if (ok) { addSticker('lab-' + S.exp); toast('Sticker earned: ' + e.t); }
      };
    });
  }
  function check() {
    if (S.mode === 'guided') {
      var st = EXP[S.exp].steps;
      while (S.step < st.length && st[S.step][1]()) S.step++;
    }
    drawGuide();
  }
  function drawBook() {
    var keys = Object.keys(R), n = keys.filter(function (k) { return S.found[k]; }).length;
    $('book').innerHTML = '<h3>My lab book</h3><p class="small">' + n + ' of ' + keys.length + ' reactions discovered. Undiscovered ones stay hidden until you find them.</p><div class="found">' +
      keys.map(function (k) { return S.found[k] ? '<span class="got" title="' + R[k].eq + '">' + R[k].name.split(' (')[0] + '</span>' : '<span>?</span>'; }).join('') + '</div>';
  }

  /* ---------- modes ---------- */
  function mode(m) { S.mode = m; $('mGuided').classList.toggle('on', m === 'guided'); $('mExplore').classList.toggle('on', m === 'explore'); act('clear'); }
  $('mGuided').onclick = function () { mode('guided'); };
  $('mExplore').onclick = function () { mode('explore'); };

  drawBeaker(); drawBook(); check();
})();
