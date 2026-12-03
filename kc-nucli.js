'use strict';
// ---------- Estat ----------
const KEY = 'kcalma.web.v1';
const DEFAULT = () => ({ lang: 'ca', name: '', goals: { kcal: 2250, protein: 140, carbs: 250, fat: 70 }, margin: 100, meals: [], weights: [],
  weightGoal: 0, favs: [], recents: [], custom: [], recipes: [], water: {}, showWater: true, onboarded: false, profile: null, pantry: [], extras: [], usePantry: true, autoConsume: false, workouts: [], addBurned: false, planned: [], hiddenShop: [], shopOther: [], rnotes: {}, week: null, overrides: {}, weightGoalDate: '', rcats: [], rcatMap: {}, rphotos: {}, routines: [], sessions: [], draft: null, restSec: 90, bodyfat: [], pphotos: [], favMeals: [], supps: [], suppLog: {}, exceptions: {}, lastBackup: 0, backupSnooze: 0 });
let S;
try { S = Object.assign(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = DEFAULT(); }
if (S.onboarded === undefined || S.onboarded === false) { if (!S.loggedOut && (S.meals.length || S.weights.length || S.name)) S.onboarded = true; }
function save() { try { if (S.onboarded) delete S.loggedOut; S.editedAt = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); if (typeof cloudSchedule === 'function') cloudSchedule(); } catch (e) { toast('No s’ha pogut desar (memòria plena?)'); } }

const HIDE_TXT = new Set(['shopemptyh', 'nofavh', 'nofavrec', 'cookempty', 'trainmk', 'trainfree2', 'noroutines', 'exemptyh', 'rtsh', 'shopcover', 'noweights', 'nosessions', 'exnone', 'pantryempty', 'shopempty', 'nofav', 'addedtoday', 'rtdelcat', 'dietmiss'].concat(['duphint', 'dupweekh', 'shopdaysh', 'quickhint', 'goalshint', 'install', 'wsub', 'actd', 'resulthint', 'wp_bodynote', 'wp_id', 'wp_note', 'wp_closs', 'wp_cgain', 'wp_ckeep', 'usepantryd', 'autoconsumed', 'exaddburnedd', 'plannothint', 'weekhint', 'fromplan', 'recnote', 'exceptionhint', 'rirhint', 'trainhint', 'openmonth', 'accnote', 'habhint', 'exlibraryh', 'impdieth', 'templh', 'orderhint', 'similarh', 'alth', 'sugnote', 'weekplanh', 'favpickh', 'rtsh2', 'keepawake', 'burnedhow', 'barcodehint']));
const t = (k, ...a) => {
  if (HIDE_TXT.has(k)) return '';
  const v = I[k]; let s = v ? v[LI[S.lang]] : k; let i = 0;
  return s.replace(/%s/g, () => (a[i++] ?? ''));
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; };
const r0 = n => Math.round(n);
const fmt1 = n => (Math.round(n * 10) / 10).toString().replace('.', S.lang === 'en' ? '.' : ',');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const fmtMin = m => { m = Math.round(m); return m >= 60 ? `${Math.floor(m / 60)} h ${pad(m % 60)} min` : `${m} min`; };
const fmtLong = ms => { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${h} h ${pad(m)} min ${pad(x)} s` : `${m} min ${pad(x)} s`; };
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDay = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); };
const today = () => dayKey();
const locale = () => ({ ca: 'ca-ES', en: 'en-GB', es: 'es-ES' }[S.lang]);

// ---------- Dades d'aliments ----------
let FOODS = [], RECIPES = [], SERV = {};
const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const allFoods = () => FOODS.concat(S.custom);
const foodById = id => allFoods().find(f => f.id === id);
const fname = f => (S.lang === 'ca' ? f.nameCA : S.lang === 'en' ? f.nameEN : null) || f.name;
const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 9; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const fuzzyHay = (words, h) => { const hw = h.split(/[^a-z0-9ñç]+/).filter(Boolean); return words.every(w => h.includes(w) || (w.length >= 4 && hw.some(x => { const k = w.length >= 7 ? 2 : 1; return lev(w, x) <= k || lev(w, x.slice(0, w.length)) <= k; }))); };
const hay = f => norm([f.name, f.nameCA, f.nameEN, f.alias].join(' '));

// ---------- Càlculs ----------
const tot = m => ({ k: m.kcal, p: m.protein, c: m.carbs, f: m.fat });
function mealsOn(day) { return S.meals.filter(m => m.day === day).sort((a, b) => a.ts - b.ts); }
function sums(day) { return mealsOn(day).reduce((a, m) => ({ k: a.k + m.kcal, p: a.p + m.protein, c: a.c + m.carbs, f: a.f + m.fat }), { k: 0, p: 0, c: 0, f: 0 }); }
function eatenType(day, type) { return mealsOn(day).filter(m => m.type === type).reduce((a, m) => a + m.kcal, 0); }
function mkItem(f, g) { return { id: uid(), fid: f.id, n: fname(f), g, k: f.kcal, p: f.protein, c: f.carbs, f: f.fat }; }
function fromItems(items, extra) {
  const s = items.reduce((a, i) => ({ kcal: a.kcal + i.k * i.g / 100, protein: a.protein + i.p * i.g / 100, carbs: a.carbs + i.c * i.g / 100, fat: a.fat + i.f * i.g / 100 }), { kcal: 0, protein: 0, carbs: 0, fat: 0 });
  return Object.assign(s, extra, { items });
}
function addMealEntry(e) { S.meals.push(Object.assign({ id: uid(), ts: Date.now() }, e)); }
function buildFood(f, g, type, day) { const it = mkItem(f, g); return fromItems([it], { day, type, title: it.n, grams: g, recipe: false }); }
function buildRecipe(r, type, day) {
  const items = r.items.map(i => { const f = foodById(i.f); return f ? mkItem(f, i.g) : null; }).filter(Boolean);
  const e = fromItems(items, { day, type, title: r.name, recipe: true, rid: r.id }); if (S.rphotos[r.id]) e.photo = S.rphotos[r.id]; return e;
}
const MEAL_ALIAS = { esmorzar: 'Esmorzar', breakfast: 'Esmorzar', desayuno: 'Esmorzar', dinar: 'Dinar', lunch: 'Dinar', comida: 'Dinar', almuerzo: 'Dinar', berenar: 'Berenar', snack: 'Berenar', merienda: 'Berenar', sopar: 'Sopar', dinner: 'Sopar', cena: 'Sopar', altres: 'Altres', other: 'Altres', otros: 'Altres' };
function findFood(x) {
  const all = allFoods();
  if (x.id) { const f = all.find(f => f.id === x.id); if (f) return f; }
  const n = norm(x.food || x.name || x.n || ''); if (!n) return null;
  let f = all.find(f => [f.name, f.nameCA, f.nameEN].some(v => norm(v) === n)); if (f) return f;
  const ws = n.split(/[\s,]+/).filter(w => w.length > 1);
  return all.find(f => ws.every(w => hay(f).includes(w))) || null;
}
// Converteix un fitxer de dieta en menjars planificats
function importDiet(j, start, weeks, replace) {
  if (!j || !Array.isArray(j.days)) throw new Error('format');
  const out = [], missing = new Set(); let n = 0;
  const maxOff = Math.max(...j.days.map((d, i) => +d.day || i + 1));
  const span = maxOff <= 7 ? 7 : maxOff;
  for (let w = 0; w < Math.max(1, weeks); w++) j.days.forEach((d, i) => {
    const off = (+d.day || i + 1) - 1 + w * span, day = d.date && w === 0 && /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : addDays(start, off);
    (d.meals || []).forEach(m => {
      const type = MEAL_ALIAS[norm(m.type)] || (MEALS.includes(m.type) ? m.type : 'Altres');
      const items = (m.items || []).map(it => { const f = findFood(it); if (!f) { missing.add(it.food || it.name || it.id || '?'); return null; } return mkItem(f, +it.g || 100); }).filter(Boolean);
      if (items.length) { out.push(fromItems(items, { day, type, title: m.title || items.map(i => i.n).slice(0, 2).join(' + '), recipe: false })); n++; }
    });
  });
  if (replace) { const days = new Set(out.map(e => e.day)); S.planned = S.planned.filter(p => !days.has(p.day)); }
  out.forEach(planEntry);
  return { meals: n, days: new Set(out.map(e => e.day)).size, missing: [...missing] };
}

// ---------- Què puc menjar: kcal per àpat i receptes que hi encaixen ----------
const MEAL_W = { Esmorzar: .25, Dinar: .35, Berenar: .10, Sopar: .30 };
const COMBOS = {
  Esmorzar: [
    ['Civada amb iogurt grec i plàtan', [['Flocs de civada', 60], ['Iogurt grec natural', 150], ['Plàtan', 100], ['Ametlles', 10]]],
    ['Truita amb torrada i alvocat', [['Ou sencer', 110], ["Clara d'ou", 100], ['Pa integral', 80], ['Alvocat', 40]]],
    ['Skyr amb muesli i maduixes', [['Skyr natural', 200], ['Muesli', 40], ['Maduixes', 100], ['Nous', 10]]],
    ['Pa integral amb tonyina i iogurt', [['Pa integral', 80], ['Tonyina al natural (llauna, escorreguda)', 80], ['Tomàquet', 80], ['Iogurt natural desnatat', 200]]],
    ['Batut de llet, plàtan i civada', [['Llet semidesnatada', 250], ['Plàtan', 100], ['Flocs de civada', 40], ['Crema de cacauet', 15]]]
  ],
  Dinar: [
    ['Pollastre amb arròs i bròquil', [['Pit de pollastre (cru)', 200], ['Arròs blanc (cru)', 70], ['Bròquil', 200], ["Oli d'oliva", 8]]],
    ['Salmó amb patata i espinacs', [['Salmó (cru)', 150], ['Patata bullida', 250], ['Espinacs', 150], ["Oli d'oliva", 5]]],
    ['Pasta amb vedella i tomàquet', [['Pasta (crua)', 80], ['Carn picada magra de vedella (crua)', 160], ['Tomàquet triturat', 150], ['Carbassó', 150]]],
    ['Llenties amb pollastre i pastanaga', [['Llenties (cuites)', 300], ['Cuixa de pollastre sense pell (crua)', 180], ['Pastanaga', 100], ['Arròs blanc (cru)', 30]]],
    ['Tofu amb arròs integral i carbassó', [['Tofu', 200], ['Arròs integral (cru)', 70], ['Carbassó', 150], ["Oli d'oliva", 8]]],
    ['Gall dindi amb quinoa i pebrot', [['Pit de gall dindi (cru)', 200], ['Quinoa (cuita)', 200], ['Pebrot vermell', 150], ['Alvocat', 40]]]
  ],
  Berenar: [
    ['Skyr amb poma i nous', [['Skyr natural', 200], ['Poma', 120], ['Nous', 10]]],
    ['Requesó amb raïm i ametlles', [['Requesó / cottage', 200], ['Raïm', 100], ['Ametlles', 15]]],
    ['Iogurt grec amb civada i maduixes', [['Iogurt grec natural', 150], ['Flocs de civada', 30], ['Maduixes', 100]]],
    ['Pa de sègol amb formatge fresc', [['Pa de sègol', 60], ['Formatge fresc batut 0 %', 150], ['Tomàquet', 80]]]
  ],
  Sopar: [
    ['Lluç amb moniato i mongetes verdes', [['Lluç (cru)', 220], ['Moniato bullit', 250], ['Mongetes verdes', 200], ["Oli d'oliva", 8]]],
    ['Truita de patata i amanida', [['Ou sencer', 165], ['Patata bullida', 200], ['Tomàquet', 150], ["Oli d'oliva", 8]]],
    ['Pollastre amb quinoa i verdures', [['Pit de pollastre (cru)', 180], ['Quinoa (cuita)', 200], ['Carbassó', 150], ["Oli d'oliva", 8]]],
    ['Salmó amb arròs i bròquil', [['Salmó (cru)', 140], ['Arròs blanc (cru)', 60], ['Bròquil', 200]]],
    ['Tonyina amb patata i enciam', [['Tonyina al natural (llauna, escorreguda)', 120], ['Patata bullida', 250], ['Tomàquet', 120], ["Oli d'oliva", 8]]]
  ]
};
function comboFor(tpl, budget) {
  const base = tpl[1].map(([n, g]) => { const f = findFood({ food: n }); return f ? { f, g } : null; }).filter(Boolean);
  const bk = base.reduce((a, x) => a + x.f.kcal * x.g / 100, 0) || 1, k = Math.min(Math.max(budget / bk, .45), 2.4);
  const items = base.map(x => ({ f: x.f, g: Math.max(5, Math.round(x.g * k / 5) * 5) }));
  const sum = items.reduce((a, x) => ({ k: a.k + x.f.kcal * x.g / 100, p: a.p + x.f.protein * x.g / 100, c: a.c + x.f.carbs * x.g / 100, f: a.f + x.f.fat * x.g / 100 }), { k: 0, p: 0, c: 0, f: 0 });
  return { name: tpl[0], items, kcal: sum.k, p: sum.p, c: sum.c, fat: sum.f };
}
// proposta ordenada per com d'equilibrada és respecte a la teva proporció de proteïna objectiu
const MEALTAG = { Esmorzar: 'esmorzar', Dinar: 'dinar', Berenar: 'berenar', Sopar: 'sopar' };
function mealPool(m) {
  const fromRec = S.recipes.concat(RECIPES).filter(r => (r.c || []).includes(MEALTAG[m]) && r.items && r.items.length).map(r => ({ name: r.name, base: r.items.map(i => ({ f: foodById(i.f), g: i.g })).filter(x => x.f) }));
  const fromCombos = COMBOS[m].map(tpl => ({ name: tpl[0], base: tpl[1].map(([n, g]) => { const f = findFood({ food: n }); return f ? { f, g } : null; }).filter(Boolean) }));
  const seen = new Set(); return fromRec.concat(fromCombos).filter(p => p.base.length && !seen.has(p.name.toLowerCase()) && seen.add(p.name.toLowerCase()));
}
function buildCombo(p, k) {
  const items = p.base.map(x => ({ f: x.f, g: Math.max(5, Math.round(x.g * k / 5) * 5) }));
  const sum = items.reduce((a, x) => ({ k: a.k + x.f.kcal * x.g / 100, p: a.p + x.f.protein * x.g / 100, c: a.c + x.f.carbs * x.g / 100, f: a.f + x.f.fat * x.g / 100 }), { k: 0, p: 0, c: 0, f: 0 });
  return { name: p.name, items, kcal: sum.k, p: sum.p, c: sum.c, fat: sum.f };
}
let SUGOFF = 0;
// retorna {have: receptes que es poden fer amb el rebost, miss: les que et falten aliments}
function suggestions(m, budget, goals) {
  const share = goals.protein * 4 / Math.max(goals.kcal, 1), usePan = S.pantry.length > 0;
  const have = [], miss = [];
  mealPool(m).forEach(p => {
    const bk = p.base.reduce((a, x) => a + x.f.kcal * x.g / 100, 0) || 1, kb = Math.min(Math.max(budget / bk, .45), 2.4);
    const key = p.base.filter(x => x.g > 15);
    let k = kb, full = false;
    if (usePan && key.length) { const kmax = Math.min(...key.map(x => pantryG(x.f.id) / x.g)); if (kmax >= .5) { full = true; k = Math.min(kb, kmax); } }
    const c = buildCombo(p, k);
    c.have = c.items.map(x => pantryG(x.f.id) >= x.g * .9);
    c.cov = key.length ? key.filter(x => pantryG(x.f.id) >= x.g * .5).length / key.length : 0;
    c.score = Math.abs(c.p * 4 / Math.max(c.kcal, 1) - share) + Math.abs(c.kcal - budget) / Math.max(budget, 1) * .6;
    (full ? have : miss).push(c);
  });
  const pick = (arr, sorter) => { arr.sort(sorter); const out = []; for (let i = 0; i < Math.min(3, arr.length); i++) out.push(arr[(i + SUGOFF * 3) % arr.length]); return out.filter((x, i, a) => a.indexOf(x) === i); };
  return { have: pick(have, (a, b) => a.score - b.score), miss: pick(miss, (a, b) => (usePan ? Math.round(b.cov * 4) - Math.round(a.cov * 4) : 0) || (a.score - b.score)) };
}
function mealPlanSheet() {
  const sh = openSheet(t('whatmeal'), '', { tall: true, onClose: render });
  const draw = () => {
    const d = today(), target = targetFor(d), eaten = sums(d).k, on = S.mealOn = S.mealOn || { Esmorzar: true, Dinar: true, Berenar: true, Sopar: true };
    const pending = ['Esmorzar', 'Dinar', 'Berenar', 'Sopar'].filter(m => on[m] && eatenType(d, m) <= 0);
    const remaining = Math.max(target - eaten, 0), W = pending.reduce((a, m) => a + MEAL_W[m], 0) || 1;
    const goals = goalFor(d), mg = S.margin || 100;
    sh.body.innerHTML = `<div class="card center"><div class="muted small">${t('remainingtoday')}</div><div class="big" style="font-size:38px;font-weight:800">${r0(remaining)} <span style="font-size:18px">kcal</span></div><div class="muted small">${t('margintxt', r0(target - mg), r0(target + mg))}</div></div>
      <div class="lbl">${t('whichmeals')}</div><div class="card">${['Esmorzar', 'Dinar', 'Berenar', 'Sopar'].map(m => `<label class="row" style="border:0"><span class="grow">${t(m)}${eatenType(d, m) > 0 ? ` <span class="muted small">· ${t('alreadyate')} (${r0(eatenType(d, m))} kcal)</span>` : ''}</span><input type="checkbox" data-mo="${m}" ${on[m] ? 'checked' : ''} style="width:26px;height:26px"></label>`).join('')}</div>
      ${pending.length ? pending.map(m => { const b = remaining * MEAL_W[m] / W; const sg = suggestions(m, b, goals), usePan = S.pantry.length > 0;
        const card = (p, sec, i) => { const miss = p.items.filter((x, j) => usePan && !p.have[j]); return `<div class="card"><div class="bold">${esc(p.name)}</div><div class="muted small">${p.items.map((x, j) => `${usePan ? (p.have[j] ? '✓ ' : '✗ ') : ''}${esc(fname(x.f))} ${x.g} g`).join(' · ')}</div>${miss.length ? `<div class="small amber">${t('missingf', miss.map(x => fname(x.f)).join(', '))}</div>` : ''}<div class="stats" style="margin:8px 0"><div>${r0(p.kcal)}<span>kcal</span></div><div>${r0(p.p)} g<span>${t('protein')}</span></div><div>${r0(p.c)} g<span>${t('carbs')}</span></div><div>${r0(p.fat)} g<span>${t('fat')}</span></div></div><div style="display:flex;gap:8px"><button class="btn primary small" data-sadd="${m}.${sec}.${i}" style="flex:1">＋ ${t('addmine')}</button></div></div>`; };
        return `<h2>${t(m)} · ~${r0(b)} kcal <span class="muted small" style="text-transform:none">(${r0(b - mg / 3)}–${r0(b + mg / 3)})</span></h2>${usePan ? `<div class="lbl">🧊 ${t('withpantry')}</div>${sg.have.length ? sg.have.map((p, i) => card(p, 'h', i)).join('') : `<p class="muted small">${t('nopantryrec')}</p>`}<div class="lbl">🛒 ${t('buysome')}</div>` : ''}${sg.miss.map((p, i) => card(p, 'x', i)).join('')}`; }).join('') + `<button class="btn" id="sugmore" style="width:100%;margin-top:6px">↻ ${t('othersug')}</button>` : `<p class="muted center">${t('nopending')}</p>`}
      <p class="muted small center">${t('sugnote')}</p>`;
    sh.body.querySelectorAll('[data-mo]').forEach(c => c.onchange = () => { on[c.dataset.mo] = c.checked; save(); draw(); });
    const mo = sh.body.querySelector('#sugmore'); if (mo) mo.onclick = () => { SUGOFF++; draw(); };
    sh.body.querySelectorAll('[data-sadd]').forEach(b => b.onclick = () => { const [m, sec, i] = b.dataset.sadd.split('.'), bud = remaining * MEAL_W[m] / W, sg = suggestions(m, bud, goals), p = (sec === 'h' ? sg.have : sg.miss)[+i]; const e = fromItems(p.items.map(x => mkItem(x.f, x.g)), { day: d, type: m, title: p.name, recipe: false }); addMealEntry(e); consumePantry(e.items); save(); toast('✓ ' + t('saved')); draw(); render(); });
  };
  sh.refresh = draw; draw();
}

// ---------- Pla setmanal d'entrenament segons els dies i l'enfocament ----------
const PLAN_SPLITS = {
  eq: { 2: ['Full body', 'Full body B'], 3: ['Push (pit, espatlles, tríceps)', 'Pull (esquena, bíceps)', 'Legs (cames)'], 4: ['Pit i tríceps', 'Esquena i bíceps', 'Cames: quàdriceps', 'Espatlles'], 5: ['Pit i tríceps', 'Esquena i bíceps', 'Cames: quàdriceps', 'Espatlles', 'Cames: femoral i glutis'], 6: ['Push (pit, espatlles, tríceps)', 'Pull (esquena, bíceps)', 'Legs (cames)', 'Pit (volum)', 'Esquena (volum)', 'Cames: femoral i glutis'] },
  up: { 2: ['Tors (superior)', 'Tors inferior (cames)'], 3: ['Pit i tríceps', 'Esquena i bíceps', 'Espatlles'], 4: ['Pit i tríceps', 'Esquena i bíceps', 'Espatlles', 'Cames: quàdriceps'], 5: ['Pit i tríceps', 'Esquena i bíceps', 'Espatlles', 'Braços (bíceps i tríceps)', 'Cames: quàdriceps'], 6: ['Pit i tríceps', 'Esquena i bíceps', 'Espatlles', 'Braços (bíceps i tríceps)', 'Pit (volum)', 'Cames: quàdriceps'] },
  lg: { 2: ['Cames i glutis', 'Full body'], 3: ['Cames: quàdriceps', 'Cames: femoral i glutis', 'Glutis'], 4: ['Cames: quàdriceps', 'Cames: femoral i glutis', 'Tors (superior)', 'Glutis'], 5: ['Cames: quàdriceps', 'Cames: femoral i glutis', 'Tors (superior)', 'Glutis', 'Abdominals i core'], 6: ['Cames: quàdriceps', 'Cames: femoral i glutis', 'Esquena i bíceps', 'Glutis', 'Pit i tríceps', 'Abdominals i core'] },
  bw: { 2: ['Pes corporal (a casa)', 'Abdominals i core'], 3: ['Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic'], 4: ['Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic', 'Pes corporal (a casa)'], 5: ['Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic', 'Pes corporal (a casa)', 'Abdominals i core'], 6: ['Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic', 'Pes corporal (a casa)', 'Abdominals i core', 'Cardio i metabòlic'] }
};
const PLAN_DAYS = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 3, 4], 6: [0, 1, 2, 3, 4, 5] };
function weekPlanSheet() {
  let days = 3, focus = 'eq', weeks = 4;
  const sh = openSheet(t('weekplan'), '', { tall: true });
  const FO = [['eq', t('foeq')], ['up', t('foup')], ['lg', t('folg')], ['bw', t('fobw')]];
  const draw = () => {
    const names = PLAN_SPLITS[focus][days];
    sh.body.innerHTML = `<p class="muted small">${t('weekplanh')}</p>
      <div class="card"><div class="row" style="border:0"><div class="grow">${t('gymdays')}</div><div class="step"><button data-d="-1">−</button><b>${days}</b><button data-d="1">＋</button></div></div></div>
      <div class="lbl">${t('focus')}</div><div class="card">${FO.map(([k, l]) => `<button class="row" style="width:100%" data-f="${k}"><span class="grow" style="text-align:left">${l}</span>${focus === k ? '<b class="brand">✓</b>' : ''}</button>`).join('')}</div>
      <div class="card"><div class="row" style="border:0"><div class="grow">${t('plweeks')}</div><div class="step"><button data-w="-1">−</button><b>${weeks}</b><button data-w="1">＋</button></div></div></div>
      <div class="lbl">${t('yourweek')}</div><div class="card">${names.map((n, i) => `<div class="row"><div class="thumb">${['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'][PLAN_DAYS[days][i]]}</div><div class="grow">${esc(n)}</div></div>`).join('')}</div>
      <button class="btn primary" id="plgo">${t('plmake')}</button>`;
    sh.body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { days = Math.min(6, Math.max(2, days + +b.dataset.d)); draw(); });
    sh.body.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { weeks = Math.min(12, Math.max(1, weeks + +b.dataset.w)); draw(); });
    sh.body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { focus = b.dataset.f; draw(); });
    sh.body.querySelector('#plgo').onclick = () => {
      S.rtCats = S.rtCats || []; let cat = S.rtCats.find(c => c.name === t('weekplancat')); if (!cat) { cat = { id: 'rc' + uid(), name: t('weekplancat') }; S.rtCats.push(cat); }
      const routines = names.map(n => { const tp = RT_TEMPL.find(x => x.n === n); let r = S.routines.find(x => x.tpl === n); if (!r && tp) { r = makeTemplRoutine(tp); r.cat = cat.id; } return r; });
      const mon = (parseDay(today()).getDay() + 6) % 7, start = addDays(today(), -mon); let added = 0;
      for (let w = 0; w < weeks; w++) PLAN_DAYS[days].forEach((wd, i) => { const day = addDays(start, w * 7 + wd); if (day >= today() && routines[i]) { planAddRoutine(day, routines[i].id); added++; } });
      save(); sh.close(); render(); toast('✓ ' + t('plmade', added));
    };
  };
  draw();
}
const WDAYS = { dilluns: 1, lunes: 1, monday: 1, dimarts: 2, martes: 2, tuesday: 2, dimecres: 3, miercoles: 3, wednesday: 3, dijous: 4, jueves: 4, thursday: 4, divendres: 5, viernes: 5, friday: 5, dissabte: 6, sabado: 6, saturday: 6, diumenge: 7, domingo: 7, sunday: 7 };
function parseDietText(txt) {
  const days = []; let cur = null, auto = 0;
  const day = n => { let d = days.find(x => x.day === n); if (!d) { d = { day: n, meals: [] }; days.push(d); } return d; };
  const food1 = nm => { nm = nm.trim(); const c = [nm, nm.replace(/(es|s)$/, '')]; for (const x of c) { const f = findFood({ food: x }); if (f) return f; } return null; };
  txt.split(/\n+/).map(l => l.trim()).filter(Boolean).forEach(line => {
    const nl = norm(line).replace(/[:.\-–]+$/, '').trim();
    const dm = nl.match(/^(?:dia|day)\s*(\d+)\b/); if (dm && !line.includes(':')) { cur = day(+dm[1]); return; }
    if (WDAYS[nl]) { cur = day(WDAYS[nl]); return; }
    const m = line.match(/^([^:]+):\s*(.+)$/); if (!m) return;
    const type = MEAL_ALIAS[norm(m[1]).trim()]; if (!type) return;
    if (!cur) cur = day(1);
    const items = [];
    m[2].split(/[,;+]|\s+i\s+|\s+y\s+|\s+and\s+/).map(x => x.trim()).filter(Boolean).forEach(x => {
      let q, u, nm, mm;
      if ((mm = x.match(/^(\d+(?:[.,]\d+)?)\s*(kg|g|gr|grams|ml|l)?\s*(?:de |d'|of )?(.+)$/i))) { q = num(mm[1]); u = (mm[2] || '').toLowerCase(); nm = mm[3]; }
      else if ((mm = x.match(/^(.+?)\s+(\d+(?:[.,]\d+)?)\s*(g|gr|ml)$/i))) { nm = mm[1]; q = num(mm[2]); u = 'g'; }
      else { nm = x; q = 1; u = ''; }
      const f = food1(nm); if (!f) { items.push({ food: nm, g: 0 }); return; }
      let g = q; if (u === 'kg' || u === 'l') g = q * 1000; else if (!u) { const sv = SERV[f.id]; g = q * (sv ? sv[3] : 100); }
      items.push({ food: f.id, id: f.id, g: Math.round(g) });
    });
    if (items.length) cur.meals.push({ type, items });
  });
  return days.length ? { app: 'Kcalma-diet', v: 1, days } : null;
}
function importDietSheet() {
  const sh = openSheet(t('impdiet'), `<p class="muted small">${t('impdieth')}</p>
    <button class="btn" id="df" style="width:100%;margin-bottom:10px">📄 ${t('pickfile')}</button>
    <textarea id="dt" rows="6" placeholder="${esc(t('pastediet'))}" style="width:100%;font-size:14px;font-family:ui-monospace,monospace" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>
    <div class="card" style="margin-top:12px"><div class="row"><div class="grow">${t('dietstart')}</div><input type="date" id="ds" value="${today()}" style="width:auto"></div>
      <div class="row"><div class="grow">${t('dietweeks')}</div><input type="text" inputmode="numeric" id="dw" value="1" class="numbox" style="width:60px!important;text-align:center"></div>
      <label class="row" style="border:0"><span class="grow">${t('dietrepl')}</span><input type="checkbox" id="dr" checked style="width:26px;height:26px"></label></div>
    <button class="btn primary" id="dgo">${t('impdiet')}</button><div id="dres" style="margin-top:12px"></div>`, { tall: true });
  const q = x => sh.body.querySelector(x);
  q('#df').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json,text/plain'; i.onchange = async () => { q('#dt').value = await i.files[0].text(); }; i.click(); };
  q('#dgo').onclick = () => {
    let j; try { j = JSON.parse(q('#dt').value.trim()); } catch (e) { j = parseDietText(q('#dt').value); if (!j) { q('#dres').innerHTML = `<p class="red center">${t('dietbad')}</p>`; return; } }
    try {
      const wk = Math.min(Math.max(Math.round(num(q('#dw').value)) || 1, 1), 12), start = q('#ds').value || today();
      const r = importDiet(j, start, wk, q('#dr').checked); save(); render();
      q('#dres').innerHTML = `<div class="card center"><div class="big" style="font-size:34px;font-weight:800">${r.meals}</div><div class="muted">${t('dietdone', r.days)}</div></div>${r.missing.length ? `<p class="amber small">${t('dietmiss')}: ${esc(r.missing.join(', '))}</p>` : ''}`;
    } catch (e) { q('#dres').innerHTML = `<p class="red center">${t('dietbad')}</p>`; }
  };
}
function planEntry(e) { S.planned.push(Object.assign({ id: uid(), ts: Date.now() }, e)); }
function markEaten(p) {
  const e = JSON.parse(JSON.stringify(p)); e.id = uid(); e.ts = p.day === today() ? Date.now() : parseDay(p.day).getTime() + 12 * 3600e3;
  S.meals.push(e); consumePantry(e.items); S.planned = S.planned.filter(x => x.id !== p.id);
}
function addFoodMeal(f, g, type, day) {
  const base = buildFood(f, g, type, day);
  if (day !== today()) base.ts = parseDay(day).getTime() + 12 * 3600e3;
  addMealEntry(base); consumePantry(base.items);
  S.recents = [f.id].concat(S.recents.filter(x => x !== f.id)).slice(0, 12);
}
function addRecipeMeal(r, type, day) {
  const e = buildRecipe(r, type, day);
  if (day !== today()) e.ts = parseDay(day).getTime() + 12 * 3600e3;
  addMealEntry(e); consumePantry(e.items);
}
const pantryG = id => (S.pantry.find(p => p.f === id) || { g: 0 }).g;
function setPantry(id, g) { const old = S.pantry.find(p => p.f === id); S.pantry = S.pantry.filter(p => p.f !== id); if (g > 0.5) S.pantry.push({ f: id, g, exp: old && old.exp }); S.pantry.sort((a, b) => fname(foodById(a.f) || { name: a.f }).localeCompare(fname(foodById(b.f) || { name: b.f }))); }
const SHORTD = ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'];
const longDay = d => parseDay(d).toLocaleDateString(locale(), { weekday: 'long' });
function nextShopDay(from) { const ds = S.shopDays || []; if (!ds.length) return null; for (let i = 0; i < 7; i++) { const d = addDays(from, i); if (ds.includes(dowIdx(d))) return d; } return null; }
function shopCover(d) { const ds = S.shopDays || []; for (let i = 1; i <= 7; i++) if (ds.includes(dowIdx(addDays(d, i)))) return i; return 7; }
// què has menjat la setmana passada durant els mateixos dies que cobrirà aquesta compra, menys el que ja tens al rebost
function lastWeekNeed(d) {
  const L = shopCover(d), from = addDays(d, -7), need = {};
  for (let i = 0; i < L; i++) mealsOn(addDays(from, i)).forEach(m => (m.items || []).forEach(it => { if (it.fid) need[it.fid] = (need[it.fid] || 0) + it.g; }));
  const all = Object.entries(need).map(([f, g]) => ({ f, g: g - pantryG(f), total: g })).filter(x => foodById(x.f));
  return { L, any: all.length > 0, miss: all.filter(x => x.g > 0.5).sort((a, b) => fname(foodById(a.f)).localeCompare(fname(foodById(b.f)))) };
}
function lastWeekHTML() {
  const ds = S.shopDays || [], today0 = today(), nd = nextShopDay(today0);
  const chips = `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">${SHORTD.map((n, i) => `<button class="chip ${ds.includes(i) ? 'on' : ''}" data-sday="${i}" style="padding:8px 0;text-align:center;font-size:14px;min-width:0">${n}</button>`).join('')}</div>`;
  let body = `<p class="muted small" style="margin:8px 0 0">${t('shopdaysh')}</p>`;
  if (nd) {
    const lw = lastWeekNeed(nd), isToday = nd === today0, until = addDays(nd, lw.L - 1);
    body += `<div class="bold" style="margin:14px 0 4px">${isToday ? t('shoptoday') : t('shopnext', longDay(nd), Math.round((parseDay(nd) - parseDay(today0)) / 864e5))}</div><div class="muted small" style="margin-bottom:8px">${t('shopcover', longDay(nd), longDay(until))}</div>`;
    body += !lw.any ? `<p class="muted small">${t('lwnone')}</p>` : !lw.miss.length ? `<p class="brand bold">${t('lwok')}</p>` : lw.miss.map(x => { const f = foodById(x.f); return `<div class="row"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}</div><div class="muted">${r0(x.g)} g</div></div>`; }).join('') + `<button class="btn primary" data-lwadd style="width:100%;margin-top:10px">${t('lwadd')}</button>`;
  }
  return `<div class="card"><div class="bold" style="margin-bottom:8px">${t('shopdays')}</div>${chips}${body}</div>`;
}
function addExtra(id, g) { const e = S.extras.find(x => x.f === id); if (e) e.g += g; else S.extras.push({ f: id, g }); }
function consumePantry(items) { if (!S.autoConsume) return; items.forEach(i => { if (i.fid && pantryG(i.fid) > 0) setPantry(i.fid, Math.max(pantryG(i.fid) - i.g, 0)); }); }
function shopLines() {
  const need = {}, add = (id, g) => { need[id] = (need[id] || 0) + g; }, to = addDays(today(), 60);
  S.planned.filter(p => p.day >= today() && p.day <= to).forEach(p => (p.items || []).forEach(i => i.fid && add(i.fid, i.g)));
  S.extras.forEach(e => add(e.f, e.g));
  return Object.entries(need).filter(([id]) => !S.hiddenShop.includes(id) && foodById(id))
    .map(([id, g]) => ({ f: id, g: g - (S.usePantry ? pantryG(id) : 0) })).filter(l => l.g > 0.5);
}
function recipesFromPantry() {
  return S.recipes.concat(RECIPES).map(r => {
    let have = 0, covered = 0, need = 0; const missing = [];
    r.items.forEach(i => { const g = pantryG(i.f); need += i.g; covered += Math.min(g, i.g); if (g >= i.g) have++; else missing.push({ f: i.f, g: i.g - g }); });
    return { r, have, total: r.items.length, missing, ratio: covered / Math.max(need, 1), covered };
  }).filter(x => x.r.items.length && x.covered > 0).sort((a, b) => (a.have * b.total === b.have * a.total) ? b.ratio - a.ratio : (b.have * a.total) - (a.have * b.total));
}
const TMET = [5, 8, 7, 6.5, 9, 6.5];
const SUBS = {
  1: [['Córrer', 'Running', 'Correr', 9.8], ['Cinta de córrer', 'Treadmill', 'Cinta de correr', 9], ['Caminar', 'Walking', 'Caminar', 3.5], ['Caminar ràpid', 'Brisk walking', 'Caminar rápido', 4.5],
      ['Senderisme', 'Hiking', 'Senderismo', 6], ['Bici', 'Cycling', 'Bici', 7.5], ['Bici estàtica', 'Stationary bike', 'Bici estática', 7], ['Spinning', 'Spinning', 'Spinning', 8.5],
      ['El·líptica', 'Elliptical', 'Elíptica', 5], ['Natació', 'Swimming', 'Natación', 6.5], ['Aquagym', 'Aqua aerobics', 'Aquagym', 5.5], ['Màquina de rem', 'Rowing machine', 'Máquina de remo', 7],
      ['Màquina d’escales', 'Stair climber', 'Escaladora', 8.8], ['Saltar a la corda', 'Jump rope', 'Saltar la cuerda', 11], ['Aeròbic', 'Aerobics', 'Aeróbic', 6.5], ['Zumba', 'Zumba', 'Zumba', 6.5],
      ['Ball', 'Dance', 'Baile', 5], ['Patinatge', 'Skating', 'Patinaje', 7], ['Esquí de fons', 'Cross-country skiing', 'Esquí de fondo', 8], ['Boxa cardio', 'Cardio boxing', 'Boxeo cardio', 7.8]],
  3: [['Ioga', 'Yoga', 'Yoga', 3], ['Pilates', 'Pilates', 'Pilates', 3.5], ['Escalada', 'Climbing', 'Escalada', 8], ['Boxa', 'Boxing', 'Boxeo', 9], ['Arts marcials', 'Martial arts', 'Artes marciales', 10], ['Calistènia', 'Calisthenics', 'Calistenia', 6], ['Atletisme', 'Athletics', 'Atletismo', 8], ['Estiraments / mobilitat', 'Stretching / mobility', 'Estiramientos / movilidad', 2.5]],
  4: [['HYROX', 'HYROX', 'HYROX', 9.5], ['CrossFit', 'CrossFit', 'CrossFit', 8.5], ['HIIT', 'HIIT', 'HIIT', 8.5], ['Circuit training', 'Circuit training', 'Circuit training', 7.5], ['Tabata', 'Tabata', 'Tabata', 9], ['Boot camp', 'Boot camp', 'Boot camp', 8]],
  2: [['Futbol', 'Football', 'Fútbol', 7], ['Futbol sala', 'Futsal', 'Fútbol sala', 7.5], ['Bàsquet', 'Basketball', 'Baloncesto', 6.5], ['Handbol', 'Handball', 'Balonmano', 8], ['Voleibol', 'Volleyball', 'Voleibol', 4],
      ['Rugbi', 'Rugby', 'Rugby', 8.3], ['Pàdel', 'Padel', 'Pádel', 6], ['Tennis', 'Tennis', 'Tenis', 7.3], ['Hoquei', 'Hockey', 'Hockey', 8], ['Waterpolo', 'Water polo', 'Waterpolo', 10], ['Beisbol', 'Baseball', 'Béisbol', 5]]
};
const subMet = (type, name) => { const x = (SUBS[type] || []).find(o => o.slice(0, 3).some(n => n === name)); return x ? x[3] : TMET[type]; };
function burnedKcal(type, min, int, name) { return Math.max(subMet(type, name) * [0.8, 1, 1.2][int] - 1, 0) * (latestWeight() || (S.profile && S.profile.w) || 70) * min / 60; }
const burnedOn = day => S.workouts.filter(w => w.day === day).reduce((a, w) => a + w.kcal, 0);
const dowIdx = day => (parseDay(day).getDay() + 6) % 7;
function goalFor(day) { return S.overrides[day] || (S.week && S.week[dowIdx(day)]) || S.goals; }
const targetFor = day => goalFor(day).kcal + (S.addBurned ? r0(burnedOn(day)) : 0);
function scaleGoal(g, key, v) {
  const n = Object.assign({}, g);
  if (key === 'kcal' && g.kcal > 0) { const r = v / g.kcal; ['protein', 'carbs', 'fat'].forEach(m => { n[m] = Math.max(1, r0(g[m] * r)); }); }
  n[key] = v; return n;
}
const plannedOn = day => S.planned.filter(p => p.day === day);
const plannedKcal = day => plannedOn(day).reduce((a, p) => a + p.kcal, 0);
function currentType() { const h = new Date().getHours(); return h >= 5 && h < 11 ? 'Esmorzar' : h >= 11 && h < 16 ? 'Dinar' : h >= 16 && h < 19 ? 'Berenar' : h >= 19 ? 'Sopar' : 'Altres'; }
function latestWeight() { return S.weights.length ? [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1).slice(-1)[0].kg : null; }
function waterGoal() { const w = latestWeight() || 70; return Math.max(1000, Math.round(w * 35 / 250) * 250); }
const liters = ml => (ml / 1000).toFixed(2).replace(/\.?0+$/, '').replace('.', S.lang === 'en' ? '.' : ',') || '0';

// ---------- Desfer i avisos ----------
let undoSnap = null, toastTimer = null;
function toast(msg, withUndo) {
  const el = document.getElementById('toast');
  el.innerHTML = `<span>${esc(msg)}</span>${withUndo ? `<button id="undoBtn">${t('undo')}</button>` : ''}`;
  el.classList.remove('hidden');
  if (withUndo) document.getElementById('undoBtn').onclick = () => { S = JSON.parse(undoSnap); save(); el.classList.add('hidden'); undoSnap = null; renderAll(); };
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add('hidden'), withUndo ? 6000 : 1800);
}
function mutate(label, fn) { fn(); save(); renderAll(); }

// ---------- Fotos (es guarden al mòbil, a IndexedDB) ----------
const PH = { db: null, urls: {} };
function phDB() { return PH.db || (PH.db = new Promise((res, rej) => { const r = indexedDB.open('kcalma-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); })); }
async function phPut(id, blob) { const db = await phDB(); return new Promise((res, rej) => { const tx = db.transaction('p', 'readwrite'); tx.objectStore('p').put(blob, id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
async function phGet(id) { try { const db = await phDB(); return await new Promise(res => { const r = db.transaction('p').objectStore('p').get(id); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); }); } catch (e) { return null; } }
async function phDel(id) { try { const db = await phDB(); db.transaction('p', 'readwrite').objectStore('p').delete(id); delete PH.urls[id]; } catch (e) {} }
async function phClear() { try { const db = await phDB(); db.transaction('p', 'readwrite').objectStore('p').clear(); PH.urls = {}; } catch (e) {} }
const blobToDataURL = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
async function phAll() {
  const out = {}; const ids = new Set(); S.meals.concat(S.planned).forEach(m => m.photo && ids.add(m.photo)); Object.values(S.rphotos).forEach(i => ids.add(i)); S.pphotos.forEach(p => ids.add(p.photo));
  for (const id of ids) { const b = await phGet(id); if (b) out[id] = await blobToDataURL(b); }
  return out;
}
async function phURL(id) { if (PH.urls[id]) return PH.urls[id]; const b = await phGet(id); if (!b) return null; return (PH.urls[id] = URL.createObjectURL(b)); }
function hydratePhotos(root) { (root || document).querySelectorAll('img[data-ph]:not([src])').forEach(async el => { const u = await phURL(el.dataset.ph); if (u) el.src = u; }); }
new MutationObserver(() => hydratePhotos(document)).observe(document.body, { childList: true, subtree: true });
const photoImg = (id, size) => `<img data-ph="${esc(id)}" alt="" style="width:${size}px;height:${size}px;object-fit:cover;border-radius:10px;flex:none;background:var(--ov)">`;
function shrinkImage(file, max = 720) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); c.toBlob(b => b ? res(b) : rej(), 'image/jpeg', 0.72); };
    img.onerror = rej; img.src = url;
  });
}
function pickPhoto(cb) {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
  i.onchange = async () => { const f = i.files[0]; if (!f) return; try { const blob = await shrinkImage(f); const id = 'p' + uid(); await phPut(id, blob); cb(id); } catch (e) { toast('No s’ha pogut desar la foto'); } };
  i.click();
}

