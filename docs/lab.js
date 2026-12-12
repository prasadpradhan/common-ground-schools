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

  /* how each element is really found at room temperature: [formula, picture, form, colour name, colour, made of] */
  var ELX = {
    H: ['H₂', 'gas2', 'A colourless, odourless gas. The lightest substance of all.', 'Colourless', '#dfe7f7', 'Pairs of atoms joined as H₂ molecules'],
    He: ['He', 'gas1', 'A colourless gas that does not burn.', 'Colourless', '#ece4ff', 'Single atoms that stay alone'],
    C: ['C', 'lumps', 'Black lumps of charcoal or soft grey graphite. Diamond is also pure carbon.', 'Black', '#2f3136', 'A giant network of carbon atoms'],
    N: ['N₂', 'gas2', 'A colourless, odourless gas. Most of the air around you.', 'Colourless', '#dfe7f7', 'Pairs of atoms joined as N₂ molecules'],
    O: ['O₂', 'gas2', 'A colourless, odourless gas. It turns pale blue when cooled into a liquid.', 'Colourless', '#dfe7f7', 'Pairs of atoms joined as O₂ molecules'],
    Ne: ['Ne', 'gas1', 'A colourless gas. It glows red-orange when electricity passes through it.', 'Colourless', '#ffe0cf', 'Single atoms that stay alone'],
    Na: ['Na', 'oil', 'A soft, shiny metal that dulls in air. Kept under kerosene.', 'Silvery white', '#d6dbe2', 'A metal: a lattice of Na atoms'],
    Mg: ['Mg', 'ribbon', 'A silvery-white metal, sold as ribbon or powder.', 'Silvery white', '#cdd3da', 'A metal: a lattice of Mg atoms'],
    Al: ['Al', 'foil', 'A light, silvery metal: foil, sheets or powder.', 'Silvery', '#cbd1d9', 'A metal: a lattice of Al atoms'],
    S: ['S₈', 'powder', 'Brittle yellow crystals or a yellow powder.', 'Yellow', '#f3cf2f', 'Rings of 8 sulphur atoms'],
    Cl: ['Cl₂', 'gas2', 'A greenish-yellow gas with a sharp, choking smell. Poisonous.', 'Greenish yellow', '#cde259', 'Pairs of atoms joined as Cl₂ molecules'],
    Ar: ['Ar', 'gas1', 'A colourless gas.', 'Colourless', '#ece4ff', 'Single atoms that stay alone'],
    K: ['K', 'oil', 'A very soft, shiny metal, softer than sodium. Kept under kerosene.', 'Silvery white', '#dcdcea', 'A metal: a lattice of K atoms'],
    Ca: ['Ca', 'granules', 'A dull silvery-grey metal, as granules or turnings.', 'Silvery grey', '#c5c8c1', 'A metal: a lattice of Ca atoms'],
    Fe: ['Fe', 'nails', 'A grey metal: nails, wire, filings or powder.', 'Grey', '#7f838b', 'A metal: a lattice of Fe atoms'],
    Cu: ['Cu', 'wire', 'A shiny reddish-brown metal: wire, turnings or sheets.', 'Reddish brown', '#c76b3b', 'A metal: a lattice of Cu atoms'],
    Zn: ['Zn', 'granules', 'A bluish-grey metal. School labs use zinc granules.', 'Bluish grey', '#a6b1be', 'A metal: a lattice of Zn atoms']
  };
  var SOLX = { H2O: ['Colourless', '#d6ecff'], CuSO4: ['Blue', '#3f7fe8'], HCl: ['Colourless', '#e4f4dc'] };

  /* picture of the substance as you would see it in a lab */
  function vis(k, c) {
    var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var ink = '#1c2a55', s = '<svg viewBox="0 0 160 130" class="vis" aria-hidden="true"><defs><linearGradient id="shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>';
    var jar = '<path d="M42 22 L42 112 Q42 122 52 122 L108 122 Q118 122 118 112 L118 22" fill="none" stroke="' + ink + '" stroke-width="3"/><rect x="36" y="13" width="88" height="9" rx="3" fill="' + ink + '" opacity=".85"/>';
    var dish = '<ellipse cx="80" cy="112" rx="66" ry="11" fill="#e9eef6" stroke="' + ink + '" stroke-width="2"/>';
    var i, x, y, h = '';
    if (k === 'gas1' || k === 'gas2') {
      h += '<rect x="44" y="24" width="72" height="96" rx="6" fill="' + c + '" opacity=".45"/>';
      for (i = 0; i < 12; i++) {
        x = 50 + (i % 3) * 22 + rnd() * 10; y = 32 + Math.floor(i / 3) * 22 + rnd() * 10;
        h += '<g class="mol" style="animation-delay:' + (rnd() * 3).toFixed(2) + 's"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="' + c + '" stroke="' + ink + '" stroke-width="1.2"/>' +
          (k === 'gas2' ? '<circle cx="' + (x + 7).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="' + c + '" stroke="' + ink + '" stroke-width="1.2"/>' : '') + '</g>';
      }
      h += jar;
    } else if (k === 'oil') {
      h += '<rect x="44" y="58" width="72" height="62" rx="6" fill="#f0d27e" opacity=".55"/><path d="M58 118 L64 92 L92 86 L104 104 L98 118 Z" fill="' + c + '" stroke="' + ink + '" stroke-width="2"/><path d="M58 118 L64 92 L92 86 L104 104 L98 118 Z" fill="url(#shine)"/>' + jar +
        '<text x="80" y="52" text-anchor="middle" font-size="10" fill="' + ink + '" opacity=".7">kerosene</text>';
    } else if (k === 'ribbon') {
      h += '<path d="M14 84 C40 34 62 116 86 70 S132 36 148 72" fill="none" stroke="' + ink + '" stroke-width="17" stroke-linecap="round"/><path d="M14 84 C40 34 62 116 86 70 S132 36 148 72" fill="none" stroke="' + c + '" stroke-width="12" stroke-linecap="round"/><path d="M14 82 C40 32 62 114 86 68 S132 34 148 70" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>';
    } else if (k === 'foil') {
      var p = 'M20 40 L58 22 L96 34 L140 20 L146 70 L132 108 L88 98 L46 114 L16 86 Z';
      h += '<path d="' + p + '" fill="' + c + '" stroke="' + ink + '" stroke-width="2"/><path d="' + p + '" fill="url(#shine)"/><path d="M58 22 L66 70 L46 114 M96 34 L88 98 M66 70 L140 20 M66 70 L132 108" stroke="' + ink + '" stroke-width="1" opacity=".3" fill="none"/>';
    } else if (k === 'lumps') {
      h += dish;
      [[30, 104], [62, 96], [94, 102], [72, 76], [112, 100]].forEach(function (q, j) {
        var r = 13 + (j % 2) * 5, pts = [];
        for (var a = 0; a < 7; a++) { var rr = r * (0.75 + rnd() * 0.4), an = a / 7 * Math.PI * 2; pts.push((q[0] + 10 + rr * Math.cos(an)).toFixed(1) + ',' + (q[1] - 2 + rr * 0.8 * Math.sin(an)).toFixed(1)); }
        h += '<polygon points="' + pts.join(' ') + '" fill="' + c + '" stroke="#000" stroke-width="1.5"/><polygon points="' + pts.join(' ') + '" fill="url(#shine)" opacity=".5"/>';
      });
    } else if (k === 'powder') {
      h += dish + '<path d="M28 110 Q80 30 132 110 Z" fill="' + c + '" stroke="#b08a00" stroke-width="2"/>';
      for (i = 0; i < 18; i++) h += '<circle cx="' + (50 + rnd() * 60).toFixed(1) + '" cy="' + (70 + rnd() * 36).toFixed(1) + '" r="1.6" fill="#b08a00" opacity=".6"/>';
      h += '<polygon points="120,100 128,88 138,98 132,110" fill="' + c + '" stroke="#b08a00" stroke-width="1.5"/>';
    } else if (k === 'granules') {
      h += dish;
      for (i = 0; i < 14; i++) {
        x = 30 + rnd() * 100; y = 92 + rnd() * 16;
        h += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (6 + rnd() * 4).toFixed(1) + '" ry="' + (4 + rnd() * 3).toFixed(1) + '" fill="' + c + '" stroke="' + ink + '" stroke-width="1.3"/><ellipse cx="' + (x - 2).toFixed(1) + '" cy="' + (y - 1.5).toFixed(1) + '" rx="3" ry="1.6" fill="#fff" opacity=".6"/>';
      }
    } else if (k === 'nails') {
      h += dish;
      [[24, 84, -8], [40, 66, 6]].forEach(function (n) {
        h += '<g transform="rotate(' + n[2] + ' 80 80)"><rect x="' + n[0] + '" y="' + n[1] + '" width="100" height="8" rx="2" fill="' + c + '" stroke="' + ink + '" stroke-width="1.5"/><rect x="' + (n[0] - 6) + '" y="' + (n[1] - 5) + '" width="8" height="18" rx="2" fill="' + c + '" stroke="' + ink + '" stroke-width="1.5"/><path d="M' + (n[0] + 100) + ' ' + n[1] + ' L' + (n[0] + 114) + ' ' + (n[1] + 4) + ' L' + (n[0] + 100) + ' ' + (n[1] + 8) + ' Z" fill="' + c + '" stroke="' + ink + '" stroke-width="1.5"/><rect x="' + n[0] + '" y="' + n[1] + '" width="100" height="3" fill="#fff" opacity=".45"/></g>';
      });
      for (i = 0; i < 16; i++) { x = 40 + rnd() * 80; y = 104 + rnd() * 10; h += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + 4).toFixed(1) + '" y2="' + (y - 2).toFixed(1) + '" stroke="' + c + '" stroke-width="2"/>'; }
    } else if (k === 'wire') {
      for (i = 0; i < 7; i++) h += '<ellipse cx="' + (40 + i * 13) + '" cy="68" rx="11" ry="34" fill="none" stroke="' + ink + '" stroke-width="7"/><ellipse cx="' + (40 + i * 13) + '" cy="68" rx="11" ry="34" fill="none" stroke="' + c + '" stroke-width="4.5"/>';
      h += '<path d="M29 68 L8 96 M131 68 L152 40" stroke="' + ink + '" stroke-width="7" stroke-linecap="round"/><path d="M29 68 L8 96 M131 68 L152 40" stroke="' + c + '" stroke-width="4.5" stroke-linecap="round"/>';
    } else if (k === 'liquid') {
      h += '<path d="M68 16 L68 52 L32 114 Q30 122 38 122 L122 122 Q130 122 128 114 L92 52 L92 16" fill="none" stroke="' + ink + '" stroke-width="3"/><path d="M50 82 L110 82 L128 114 Q130 120 122 120 L38 120 Q30 120 32 114 Z" fill="' + c + '" opacity=".85"/><rect x="62" y="10" width="36" height="7" rx="3" fill="' + ink + '" opacity=".85"/>';
    }
    return s + h + '</svg>';
  }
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
  var VAL = { H: '1', O: '2', C: '4', N: '3', Cl: '1', Na: '1', K: '1', S: '2 (6 in sulphuric acid)', Ca: '2', Mg: '2', Al: '3', Fe: '2 or 3', Cu: '2', Zn: '2' };
  /* [formula, name, counts, structure, fact] */
  var MOL = [
    ['H₂', 'Hydrogen gas', { H: 2 }, 'H–H', 'Hydrogen atoms never stay alone: two share their electrons.'],
    ['O₂', 'Oxygen gas', { O: 2 }, 'O=O, a double bond', 'The oxygen you breathe is O₂, not single O atoms.'],
    ['N₂', 'Nitrogen gas', { N: 2 }, 'N≡N, a triple bond', 'The triple bond is very strong, which is why nitrogen in air hardly reacts.'],
    ['Cl₂', 'Chlorine gas', { Cl: 2 }, 'Cl–Cl', 'A poisonous greenish-yellow gas.'],
    ['H₂O', 'Water', { H: 2, O: 1 }, 'H–O–H, a bent shape', 'Oxygen has a valency of 2, so it holds two hydrogen atoms.'],
    ['H₂O₂', 'Hydrogen peroxide', { H: 2, O: 2 }, 'H–O–O–H', 'A mild antiseptic for cleaning wounds. Same atoms as water plus one more oxygen, and a very different substance.'],
    ['CO₂', 'Carbon dioxide', { C: 1, O: 2 }, 'O=C=O, a straight line', 'Carbon has a valency of 4: two double bonds to oxygen use all four.'],
    ['CO', 'Carbon monoxide', { C: 1, O: 1 }, 'C≡O', 'A poisonous gas made when fuel burns without enough air.'],
    ['CH₄', 'Methane', { C: 1, H: 4 }, 'Carbon in the centre with four H around it', 'The main gas in natural gas and biogas. Carbon (valency 4) holds four hydrogens.'],
    ['C₂H₆O', 'Ethanol', { C: 2, H: 6, O: 1 }, 'CH₃–CH₂–OH', 'The alcohol in sanitisers. Written as C₂H₅OH in your textbook.'],
    ['C₆H₁₂O₆', 'Glucose', { C: 6, H: 12, O: 6 }, 'A ring of carbon atoms with OH groups', 'Plants make glucose by photosynthesis. Your body burns it for energy.'],
    ['NH₃', 'Ammonia', { N: 1, H: 3 }, 'Nitrogen with three H, a pyramid shape', 'Used to make fertilisers. Nitrogen has a valency of 3.'],
    ['HCl', 'Hydrogen chloride', { H: 1, Cl: 1 }, 'H–Cl', 'Dissolved in water it is hydrochloric acid, the acid in your stomach.'],
    ['HNO₃', 'Nitric acid', { H: 1, N: 1, O: 3 }, 'H–O–NO₂', 'A strong acid used to make fertilisers and explosives.'],
    ['H₂SO₄', 'Sulphuric acid', { H: 2, S: 1, O: 4 }, 'Sulphur in the centre, two =O and two –OH around it', 'Called the king of chemicals because so many industries use it. Car batteries contain it.'],
    ['SO₂', 'Sulphur dioxide', { S: 1, O: 2 }, 'O=S=O, a bent shape', 'A gas from burning fuels that causes acid rain.'],
    ['NaCl', 'Sodium chloride (table salt)', { Na: 1, Cl: 1 }, 'Na⁺ and Cl⁻ ions held by opposite charges', 'An ionic compound: sodium gives its one outer electron to chlorine.'],
    ['NaOH', 'Sodium hydroxide', { Na: 1, O: 1, H: 1 }, 'Na⁺ and OH⁻', 'A strong base used to make soap.'],
    ['NaHCO₃', 'Sodium hydrogencarbonate (baking soda)', { Na: 1, H: 1, C: 1, O: 3 }, 'Na⁺ and HCO₃⁻', 'Makes cakes and dhokla fluffy by giving off carbon dioxide.'],
    ['KCl', 'Potassium chloride', { K: 1, Cl: 1 }, 'K⁺ and Cl⁻', 'Used in low-sodium salt and fertilisers.'],
    ['CaO', 'Calcium oxide (quicklime)', { Ca: 1, O: 1 }, 'Ca²⁺ and O²⁻', 'Used to make cement and whitewash.'],
    ['CaCO₃', 'Calcium carbonate', { Ca: 1, C: 1, O: 3 }, 'Ca²⁺ and CO₃²⁻', 'Chalk, marble and limestone are all calcium carbonate.'],
    ['MgO', 'Magnesium oxide', { Mg: 1, O: 1 }, 'Mg²⁺ and O²⁻', 'The white powder left when magnesium ribbon burns.'],
    ['Al₂O₃', 'Aluminium oxide', { Al: 2, O: 3 }, '2 Al³⁺ and 3 O²⁻', 'A thin layer of it protects aluminium utensils.'],
    ['Fe₂O₃', 'Iron(III) oxide (rust)', { Fe: 2, O: 3 }, '2 Fe³⁺ and 3 O²⁻', 'The main part of rust on iron left in moist air.'],
    ['CuO', 'Copper(II) oxide', { Cu: 1, O: 1 }, 'Cu²⁺ and O²⁻', 'The black coating on heated copper.'],
    ['ZnO', 'Zinc oxide', { Zn: 1, O: 1 }, 'Zn²⁺ and O²⁻', 'Used in sunscreen and calamine lotion.']
  ];
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  function sub(n) { return n > 1 ? String(n).split('').map(function (d) { return SUB[+d]; }).join('') : ''; }
  function sameCounts(a, b) { var ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every(function (k) { return a[k] === b[k]; }); }

  /* ---------- state ---------- */
  var S = { mode: 'guided', sel: null, beaker: [], amt: {}, reacted: null, exp: 0, step: 0, found: {}, quiz: null, atoms: {}, molFound: {} };
  try { S.molFound = JSON.parse(localStorage.getItem('cg-lab-molecules') || '{}'); } catch (e) {}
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
    var html, row = function (k, v) { return '<dt>' + k + '</dt><dd>' + v + '</dd>'; };
    if (SOL[id]) {
      var so = SOL[id], sx = SOLX[id];
      html = '<div class="el-card"><div class="el-vis">' + vis('liquid', sx[1]) + '</div><div><div class="el-name"><span class="sym" style="background:' + so.col + ';font-size:1.05rem">' + so.f + '</span><div><h3>' + so.name + '</h3><span class="small">From the solutions shelf</span></div></div><p>' + so.fact + '</p></div><dl class="facts">' +
        row('Formula', so.f) + row('At room temperature', '<span class="state s-liquid">Liquid</span> <span class="small">a solution in water</span>') + row('Colour', '<i class="swatch" style="background:' + sx[1] + '"></i>' + sx[0]) + '</dl></div>';
    } else {
      var e = RAW.filter(function (r) { return r[1] === id; })[0], f = FACTS[id], x = ELX[id], st = f[0].toLowerCase();
      html = '<div class="el-card"><div class="el-vis">' + vis(x[1], x[4]) + '</div><div><div class="el-name"><span class="sym c-' + e[5] + '">' + id + '</span><div><h3>' + e[2] + '</h3><span class="small">Atomic number ' + e[0] + ', group ' + e[3] + ', period ' + e[4] + '. ' + CAT[e[5]] + '.</span></div></div><p>' + f[1] + '</p></div><dl class="facts">' +
        row('Formula', x[0] + ' <span class="small">(' + x[5].charAt(0).toLowerCase() + x[5].slice(1) + ')</span>') + row('At room temperature', '<span class="state s-' + st + '">' + f[0] + '</span>') + row('What it looks like', x[2]) + row('Colour', '<i class="swatch" style="background:' + x[4] + '"></i>' + x[3]) + (VAL[id] ? row('Valency', VAL[id]) : '') + '</dl></div>';
    }
    $('info').innerHTML = html + '<div class="btns" style="margin-top:10px"><button class="btn brand" id="addSel">Add ' + label(id) + ' to ' + (S.mode === 'build' ? 'the tray' : 'beaker') + '</button></div>';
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
    $('contents').innerHTML = S.beaker.length ? S.beaker.map(function (id) { return '<span class="chip"><button class="cnt" data-rm="' + id + '" aria-label="Take out some ' + nameOf(id) + '">−</button>' + label(id) + (S.amt[id] > 1 ? ' ×' + S.amt[id] : '') + ' <span class="small">' + nameOf(id) + '</span><button class="cnt" data-more="' + id + '" aria-label="Add more ' + nameOf(id) + '">+</button></span>'; }).join('') : '<span class="small">Empty beaker. Drop up to two substances here.</span>';
    $('contents').querySelectorAll('[data-rm]').forEach(function (b) { b.onclick = function () { removeOne(b.dataset.rm); }; });
    $('contents').querySelectorAll('[data-more]').forEach(function (b) { b.onclick = function () { add(b.dataset.more); }; });
    if (!S.reacted) {
      var sol = S.beaker.filter(function (id) { return SOL[id]; })[0];
      setLiquid(sol ? SOL[sol].col : '#e8f0fb', sol ? 120 : (S.beaker.length ? 26 : 0));
      fx.innerHTML = S.beaker.filter(function (id) { return !SOL[id]; }).map(function (id, i) {
        return '<circle cx="' + (105 + i * 50) + '" cy="' + (sol ? 200 : 236) + '" r="16" fill="' + (ATOM[id] || '#ccc') + '" stroke="#1c2a55" stroke-width="2"/><text x="' + (105 + i * 50) + '" y="' + (sol ? 205 : 241) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1c2a55">' + id + '</text>';
      }).join('');
    }
  }
  function add(id) {
    if (S.mode === 'build') { buildAdd(id); return; }
    if (S.reacted) { toast('Wash the beaker first to start a new experiment.'); return; }
    if (S.beaker.indexOf(id) >= 0) { S.amt[id] = (S.amt[id] || 1) + 1; drawBeaker(); toast('More ' + nameOf(id) + ' added. In a real reaction the amounts follow the balanced equation, for example 2H₂ + O₂ → 2H₂O.'); return; }
    if (S.beaker.length >= 2) { toast('The lab mixes two substances at a time. To join three or more kinds of atoms, like H₂SO₄, use "Build a molecule".'); return; }
    S.beaker.push(id); drawBeaker(); $('observe').innerHTML = '';
    if (S.beaker.length === 2) {
      var r = R[key()];
      if (r && r.need === 'none') setTimeout(function () { react(r); }, 350);
    }
    check();
  }
  function removeOne(id) {
    if (S.reacted) { toast('The reaction has already happened. Wash the beaker to start again.'); return; }
    var n = (S.amt[id] || 1) - 1;
    if (n > 0) S.amt[id] = n; else { delete S.amt[id]; S.beaker = S.beaker.filter(function (x) { return x !== id; }); }
    drawBeaker(); $('observe').innerHTML = ''; check();
  }
  function key() { return S.beaker.slice().sort().join('+'); }
  function act(a) {
    if (a === 'clear') { S.beaker = []; S.amt = {}; S.reacted = null; S.popped = false; $('flame').setAttribute('opacity', 0); drop.classList.remove('hot'); drawBeaker(); $('observe').innerHTML = ''; check(); return; }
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
      quiz: ['Sodium has a valency of 1 and chlorine has a valency of 1. What is the formula of table salt?', ['NaCl₂', 'NaCl', 'Na₂Cl'], 1, 'One sodium joins one chlorine, so the formula is NaCl.'] },
    { t: 'Burn a magnesium ribbon', d: 'The CBSE Class 10 opening activity, without the burnt fingers.', steps: [
      ['Pick magnesium (Mg)', function () { return S.sel === 'Mg' || has('Mg'); }],
      ['Put magnesium in the beaker', function () { return has('Mg'); }],
      ['Add oxygen (O)', function () { return has('O'); }],
      ['Heat it and watch the light', function () { return S.reacted === R['Mg+O']; }]],
      quiz: ['Two substances join to make one new substance. What type of reaction is this?', ['Decomposition', 'Displacement', 'Combination'], 2, 'Magnesium and oxygen combine into one product, magnesium oxide.'] },
    { t: 'Iron nail in copper sulphate', d: 'Watch a blue solution turn green.', steps: [
      ['Pour copper sulphate solution (CuSO₄) from the shelf', function () { return has('CuSO4'); }],
      ['Drop in iron (Fe)', function () { return has('Fe'); }],
      ['Wait 15 minutes', function () { return S.reacted === R['CuSO4+Fe']; }]],
      quiz: ['Why did the copper come out of the solution?', ['Iron is more reactive than copper', 'Copper is more reactive than iron', 'Heat pushed it out'], 0, 'A more reactive metal displaces a less reactive one from its compound.'] },
    { t: 'Zinc, acid and the pop test', d: 'Make a gas, then prove what it is.', steps: [
      ['Pour dilute hydrochloric acid (HCl)', function () { return has('HCl'); }],
      ['Add zinc (Zn) and watch the bubbles', function () { return S.reacted === R['HCl+Zn']; }],
      ['Bring a burning splint to the mouth of the beaker', function () { return S.popped && S.reacted === R['HCl+Zn']; }]],
      quiz: ['The gas burned with a pop. Which gas was it?', ['Oxygen', 'Hydrogen', 'Carbon dioxide'], 1, 'Hydrogen burns with a pop sound. That is the test for hydrogen.'] }
  ];
  function drawGuide() {
    var g = $('guide');
    if (S.mode === 'build') {
      g.innerHTML = '<h3>Build a molecule</h3><p class="small">Add atoms from the periodic table, as many of each as you need. Tap H twice and O once, then <b>Join the atoms</b> to make water. Use + and − on the tray to change the counts.</p>' +
        '<p class="small"><b>Valency tip:</b> it tells you how many bonds an atom makes. H makes 1, O makes 2, N makes 3 and C makes 4.</p>' +
        '<p class="small"><b>Challenges:</b> water, carbon dioxide, methane, ammonia, sulphuric acid, glucose.</p>';
      return;
    }
    if (S.mode === 'explore') {
      g.innerHTML = '<h3>Free explore</h3><p class="small">Mix any two substances, then try heating, stirring, waiting or a burning splint. Each new reaction goes into your lab book. Try sodium with water, or carbon with hydrogen.</p>';
      return;
    }
    var e = EXP[S.exp], steps = e.steps, h = '<div class="guide-top"><h3>Guided experiment</h3><div class="exp-pick">' + EXP.map(function (x, i) { return '<button data-x="' + i + '" class="' + (i === S.exp ? 'on' : '') + '">' + x.t + '</button>'; }).join('') + '</div></div><p class="small exp-desc">' + e.d + '</p><ol class="steps-list">';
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
      var st = EXP[S.exp].steps; S.step = 0;
      while (S.step < st.length && st[S.step][1]()) S.step++;
    }
    drawGuide();
  }
  function drawBook() {
    var keys = Object.keys(R), n = keys.filter(function (k) { return S.found[k]; }).length;
    var mn = MOL.filter(function (m) { return S.molFound[m[0]]; }).length;
    $('book').innerHTML = '<div class="book-grid"><div><h3>My lab book: reactions</h3><p class="small">' + n + ' of ' + keys.length + ' reactions discovered. Undiscovered ones stay hidden until you find them.</p><div class="found">' +
      keys.map(function (k) { return S.found[k] ? '<span class="got" title="' + R[k].eq + '">' + R[k].name.split(' (')[0] + '</span>' : '<span>?</span>'; }).join('') + '</div></div>' +
      '<div><h3>Molecules built</h3><p class="small">' + mn + ' of ' + MOL.length + ' molecules. Build them in "Build a molecule".</p><div class="found">' +
      MOL.map(function (m) { return S.molFound[m[0]] ? '<span class="got" title="' + m[1] + '">' + m[0] + '</span>' : '<span title="Not built yet">?</span>'; }).join('') + '</div></div></div>';
  }

  /* ---------- modes ---------- */
  function mode(m) {
    S.mode = m;
    $('mGuided').classList.toggle('on', m === 'guided'); $('mExplore').classList.toggle('on', m === 'explore'); $('mBuild').classList.toggle('on', m === 'build');
    document.querySelector('.tools:not(#buildTools)').hidden = m === 'build'; $('buildTools').hidden = m !== 'build';
    $('bottles').style.opacity = m === 'build' ? .4 : 1;
    act('clear'); S.atoms = {}; if (m === 'build') drawTray();
  }
  $('mBuild').onclick = function () { mode('build'); };

  /* ---------- molecule builder ---------- */
  function buildAdd(id) {
    if (SOL[id]) { toast('The builder uses single atoms. Pick elements from the periodic table.'); return; }
    if (NOBLE.indexOf(id) >= 0) { toast(nameOf(id) + ' is a noble gas. Its outer shell is full, so it does not form molecules.'); return; }
    var total = Object.keys(S.atoms).reduce(function (t, k) { return t + S.atoms[k]; }, 0);
    if (total >= 24) { toast('The tray is full. Clear it to build something new.'); return; }
    S.atoms[id] = (S.atoms[id] || 0) + 1; S.built = null; drawTray(); $('observe').innerHTML = '';
  }
  function drawTray() {
    var ids = Object.keys(S.atoms);
    $('contents').innerHTML = ids.length ? ids.map(function (id) {
      return '<span class="chip"><button class="cnt" data-m="' + id + '" aria-label="One less ' + nameOf(id) + '">−</button> ' + id + ' ×' + S.atoms[id] + ' <button class="cnt" data-p="' + id + '" aria-label="One more ' + nameOf(id) + '">+</button></span>';
    }).join('') : '<span class="small">The tray is empty. Add atoms: the same element can go in many times.</span>';
    $('contents').querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { buildAdd(b.dataset.p); }; });
    $('contents').querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { var k = b.dataset.m; S.atoms[k]--; if (!S.atoms[k]) delete S.atoms[k]; S.built = null; drawTray(); }; });
    setLiquid('#f4f7fd', 0);
    var balls = [], n = 0;
    ids.forEach(function (id) { for (var i = 0; i < S.atoms[id]; i++) balls.push(id); });
    var built = S.built;
    fx.innerHTML = balls.map(function (id, i) {
      var cols = 6, x = 72 + (i % cols) * 23 + (Math.floor(i / cols) % 2) * 11, y = 238 - Math.floor(i / cols) * 22;
      if (built) { x = 130 + 46 * Math.cos(i * 2 * Math.PI / balls.length) * (balls.length > 1 ? 1 : 0); y = 170 + 46 * Math.sin(i * 2 * Math.PI / balls.length) * (balls.length > 1 ? 1 : 0); }
      return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (ATOM[id] || '#ccc') + '" stroke="#1c2a55" stroke-width="2"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#1c2a55">' + id + '</text>';
    }).join('') + (built ? '<circle cx="130" cy="170" r="62" fill="none" stroke="#1fa37a" stroke-width="3" stroke-dasharray="6 6"/>' : '');
  }
  $('clearAtoms').onclick = function () { S.atoms = {}; S.built = null; drawTray(); $('observe').innerHTML = ''; };
  $('join').onclick = function () {
    var ids = Object.keys(S.atoms);
    if (!ids.length) { obs('The tray is empty. Add atoms from the periodic table first.', 'none'); return; }
    var m = MOL.filter(function (x) { return sameCounts(x[2], S.atoms); })[0];
    if (m) {
      S.built = m; drawTray(); flash();
      var isNew = !S.molFound[m[0]]; S.molFound[m[0]] = 1; try { localStorage.setItem('cg-lab-molecules', JSON.stringify(S.molFound)); } catch (e) {}
      obs('<span class="type">Molecule built</span><div class="eqn" style="font-size:1.8rem">' + m[0] + '</div><b>' + m[1] + '</b>' +
        '<p><b>How the atoms join:</b> ' + m[3] + '</p><p>' + m[4] + '</p><p class="small">Valency: ' + ids.map(function (k) { return k + ' ' + (VAL[k] || '?'); }).join(', ') + '.</p>');
      if (isNew) { toast('New molecule: ' + m[1] + '!'); if (['H₂SO₄', 'C₆H₁₂O₆'].indexOf(m[0]) >= 0) addSticker('lab-' + m[0]); }
      drawBook(); return;
    }
    // closest hint: same set of elements with different counts
    var same = MOL.filter(function (x) { var k = Object.keys(x[2]); return k.length === ids.length && ids.every(function (i) { return x[2][i]; }); });
    var more = MOL.filter(function (x) { return ids.every(function (i) { return x[2][i] && x[2][i] >= S.atoms[i]; }); });
    var have = ids.map(function (k) { return k + sub(S.atoms[k]); }).join('');
    var h = '<b>' + have + ' is not a stable molecule.</b> ';
    if (same.length) h += 'With these elements you can make ' + same.map(function (x) { return x[0] + ' (' + x[1].split(' (')[0] + ': ' + Object.keys(x[2]).map(function (k) { return x[2][k] + ' ' + k; }).join(', ') + ')'; }).join(' or ') + '. Change the counts with + and −.';
    else if (more.length) h += 'Add more atoms. These elements appear in ' + more.slice(0, 3).map(function (x) { return x[0] + ' (' + x[1].split(' (')[0] + ')'; }).join(', ') + '.';
    else h += 'Check the valencies: H makes 1 bond, O makes 2, N makes 3, C makes 4. Every bond needs a partner.';
    obs(h, 'none');
  };
  $('mGuided').onclick = function () { mode('guided'); };
  $('mExplore').onclick = function () { mode('explore'); };

  function intro() {
    $('info').innerHTML = '<h3>Element card</h3><p class="small">Tap any coloured element to see how it really looks at room temperature: a gas in a jar, a shiny metal, a yellow powder. Try sodium (Na) or chlorine (Cl).</p><div class="thumbs">' +
      [['Cl', 'A gas'], ['Na', 'A metal under kerosene'], ['S', 'A powder']].map(function (t) { var x = ELX[t[0]]; return '<figure><div class="el-vis">' + vis(x[1], x[4]) + '</div><figcaption>' + t[1] + ': ' + nameOf(t[0]).toLowerCase() + '</figcaption></figure>'; }).join('') + '</div>';
  }
  intro(); drawBeaker(); drawBook(); check();
})();
