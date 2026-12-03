'use strict';
// ---------- Vistes ----------
let TAB = 'today', FOODTAB = 'foods', PTAB = 'calendar', MONTH = today().slice(0, 7);
const app = document.getElementById('app');
const ICONS = {
  today: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 12V3M12 12l6 4"/></svg>',
  food: '<svg viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7M6 3v7M18 3c-2 1-3 4-3 7h3v11"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/></svg>',
  shop: '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
  exercise: '<svg viewBox="0 0 24 24"><path d="M4.5 4.5h15M3 3v3M5.2 2.5v4M18.8 2.5v4M21 3v3"/><circle cx="12" cy="9" r="1.7"/><path d="M12 11.2V16.5M12 12L8.2 5M12 12L15.8 5M12 16.5l-3 5M12 16.5l3 5"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14.2 3h-4l-.4 2.6a7 7 0 0 0-2 1.2l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2 1.2l.4 2.6h4l.4-2.6a7 7 0 0 0 2-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"/></svg>'
};
function tabbar() {
  return `<nav class="tabbar">${['today', 'food', 'shop', 'exercise', 'profile'].map(k => `<button data-tab="${k}" class="${TAB === k ? 'on' : ''}">${ICONS[k]}<span>${t(k)}</span></button>`).join('')}</nav>`;
}
function renderAll() { render(); sheetStack.slice().forEach(s => s.refresh && s.refresh()); }
function render() {
  const scroll = window.scrollY;
  let body = '';
  if (TAB === 'today') body = viewToday(); else if (TAB === 'food') body = viewFood(); else if (TAB === 'shop') body = viewShop(); else if (TAB === 'exercise') body = viewExercise(); else body = viewProfile();
  app.innerHTML = body + tabbar() + (TAB === 'profile' ? `<button class="topbtn" data-gear aria-label="${t('settings')}">${ICONS.gear}</button>` : '');
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { TAB = b.dataset.tab; render(); window.scrollTo(0, 0); });
  const gear = app.querySelector('[data-gear]'); if (gear) gear.onclick = settingsSheet;
  if (TAB === 'today') bindToday(); else if (TAB === 'food') bindFood(); else if (TAB === 'shop') bindShop(); else if (TAB === 'exercise') bindExercise(); else bindProfile();
  window.scrollTo(0, scroll);
}

// --- Principal ---
function ringSVG(day) {
  const target = Math.max(targetFor(day), 1), n = Math.max(r0(target / 50), 10), per = target / n;
  const cols = []; let cum = 0;
  MEALS.forEach(m => { cum += eatenType(day, m); const end = Math.min(r0(cum / per), n); while (cols.length < end) cols.push(MCOL[m]); });
  const pe = Math.min(r0((sums(day).k + plannedKcal(day)) / per), n); while (cols.length < pe) cols.push('var(--planned)');
  while (cols.length < n) cols.push('var(--unlit)');
  let s = '<svg viewBox="-115 -115 230 230">';
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i / n * 2 * Math.PI, c = Math.cos(a), si = Math.sin(a);
    s += `<line x1="${(92 * c).toFixed(1)}" y1="${(92 * si).toFixed(1)}" x2="${(115 * c).toFixed(1)}" y2="${(115 * si).toFixed(1)}" style="stroke:${cols[i]}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  return s + '</svg>';
}
function macroBar(name, v, goal) { return `<div class="macro"><div class="top"><span>${name}</span><span class="muted">${r0(v)} / ${goal} g</span></div><div class="bar"><i style="width:${Math.min(v / Math.max(goal, 1), 1) * 100}%"></i></div></div>`; }
function viewToday() {
  const d = today(), s = sums(d), left = targetFor(d) - r0(s.k);
  const tile = (m, full) => { const k = eatenType(d, m); return `<div class="tile ${full ? 'full' : ''}" data-meal="${m}"><div class="muted small">${t(m)}</div><div class="n">${k > 0 ? r0(k) : '-'}</div><div class="bar"><i style="width:${s.k > 0 ? k / s.k * 100 : 0}%;background:${MCOL[m]}"></i></div></div>`; };
  const wg = waterGoal(), w = S.water[d] || 0;
  return `<h1>${t('today')}</h1>${S.draft ? `<div class="card" style="border:1.5px solid var(--accent)"><div class="row" style="border:0"><div class="grow"><b>🏋️ ${t('intraining')}</b><div class="muted small">${esc(S.draft.name)}</div></div><button class="btn" id="draftGo">${t('traincont')}</button><button class="red" id="draftDel" style="font-size:22px;margin-left:6px" aria-label="${t('discardw')}">✕</button></div></div>` : ''}${backupBannerHTML()}<div class="card">
    <div class="ringwrap"><div class="ring" data-ring>${ringSVG(d)}<div class="mid"><div class="big ${left < 0 ? 'amber' : ''}">${r0(left)}</div><div class="muted small">${left >= 0 ? t('leftlbl') : t('overlbl')}</div><div class="muted" style="font-size:26px;line-height:1;margin-top:6px">+</div></div></div></div>
    <div class="center bold" style="margin:10px 0">${t('eatenx', r0(s.k))}</div>
    <div class="tiles">${MEALS.slice(0, 4).map(m => tile(m)).join('')}${tile('Altres')}</div>
    <button class="btn" id="mealPlanBtn" style="width:100%;margin:10px 0 4px"><span style="margin-right:8px">🍽️</span>${t('whatmeal')}</button>
    ${macroBar(t('protein'), s.p, goalFor(d).protein)}${macroBar(t('carbs'), s.c, goalFor(d).carbs)}${macroBar(t('fat'), s.f, goalFor(d).fat)}
    ${S.supps.length ? `<h2 style="margin-left:0">${t('supps')}</h2><div class="chips" style="flex-wrap:wrap">${S.supps.map(x => { const taken = (S.suppLog[d] || []).includes(x.id), late = !taken && x.time && x.time <= new Date().toTimeString().slice(0, 5); return `<button class="chip ${taken ? 'on' : ''}" data-supp="${x.id}" style="${late ? 'border:1.5px solid var(--amber);color:var(--amber)' : ''}">${taken ? '✓ ' : late ? '⏰ ' : ''}${esc(x.name)}${x.dose ? ' · ' + esc(x.dose) : ''}${x.time ? ' · ' + x.time : ''}</button>`; }).join('')}</div>` : ''}
    ${plannedOn(d).length ? `<h2 style="margin-left:0">${t('plannedtoday')}</h2>${plannedOn(d).map(p => plannedRow(p)).join('')}` : ''}
    ${S.showWater ? `<div class="row" style="border:0;margin-top:6px"><span style="font-size:22px">💧</span><div class="grow"><div style="display:flex;justify-content:space-between"><span>${t('water')}</span><span class="muted">${liters(w)} / ${liters(wg)} L</span></div><div class="bar"><i style="width:${Math.min(w / wg, 1) * 100}%;background:#73a3ff"></i></div></div><button class="btn" data-water="-250">−</button><button class="btn" data-water="250">+</button></div>` : ''}
  </div>${trainToday(d)}${new Date().getDay() === 0 ? `<h2>${t('weeksumsun')}</h2>${weekSummaryHTML()}` : ''}`;
}
const RT_TEMPL = [
  { n: 'Push (pit, espatlles, tríceps)', r: 10, k: ['bench', 'incbench', 'ohp', 'latraise', 'pushdown', 'ohext'] },
  { n: 'Pull (esquena, bíceps)', r: 10, k: ['pullup', 'barrow', 'latpull', 'facepull', 'bbcurl', 'hammer'] },
  { n: 'Legs (cames)', r: 10, k: ['squat', 'rdl', 'legpress', 'legcurl', 'lunge', 'calf'] },
  { n: 'Full body', r: 10, k: ['squat', 'bench', 'barrow', 'ohp', 'rdl', 'plank'] },
  { n: 'Full body B', r: 10, k: ['legpress', 'incbench', 'latpull', 'dbshoulder', 'legcurl', 'crunch'] },
  { n: 'Full body C (principiant)', r: 12, k: ['legpress', 'pecdeck', 'cablerow', 'dbshoulder', 'legcurl', 'plank'] },
  { n: 'Tors (superior)', r: 10, k: ['bench', 'barrow', 'dbshoulder', 'latpull', 'dbcurl', 'pushdown'] },
  { n: 'Tors inferior (cames)', r: 10, k: ['squat', 'rdl', 'lunge', 'legcurl', 'calf', 'legraise'] },
  { n: 'Cames i glutis', r: 12, k: ['squat', 'hipthrust', 'rdl', 'bulgarian', 'abduct', 'calf'] },
  { n: 'Cames: quàdriceps', r: 10, k: ['squat', 'hack', 'legpress', 'legext', 'lunge', 'calf'] },
  { n: 'Cames: femoral i glutis', r: 10, k: ['rdl', 'hipthrust', 'legcurl', 'bulgarian', 'glutekick', 'calf'] },
  { n: 'Glutis', r: 12, k: ['hipthrust', 'bulgarian', 'rdl', 'glutekick', 'abduct', 'adduct'] },
  { n: 'Pit i tríceps', r: 10, k: ['bench', 'incbench', 'dbpress', 'cablefly', 'pushdown', 'skull'] },
  { n: 'Esquena i bíceps', r: 10, k: ['pullup', 'barrow', 'latpull', 'cablerow', 'bbcurl', 'hammer'] },
  { n: 'Esquena (volum)', r: 10, k: ['deadlift', 'tbar', 'latpull', 'dbrow', 'pullover', 'reardelt'] },
  { n: 'Pit (volum)', r: 10, k: ['bench', 'incbench', 'dbpress', 'fly', 'pecdeck', 'dips'] },
  { n: 'Espatlles', r: 12, k: ['ohp', 'dbshoulder', 'latraise', 'frontraise', 'reardelt', 'shrug'] },
  { n: 'Braços (bíceps i tríceps)', r: 12, k: ['bbcurl', 'skull', 'hammer', 'pushdown', 'preacher', 'ohext'] },
  { n: 'Abdominals i core', r: 15, k: ['crunch', 'plank', 'legraise', 'abwheel', 'russian', 'cableab'] },
  { n: 'Pes corporal (a casa)', r: 12, k: ['pushup', 'lunge', 'benchdip', 'plank', 'crunch', 'burpee'] },
  { n: 'Força bàsica (pes mort, esquat, banca)', r: 5, k: ['squat', 'bench', 'deadlift', 'ohp', 'barrow'] },
  { n: 'Cardio i metabòlic', r: 15, k: ['kbswing', 'burpee', 'thruster', 'lunge', 'russian', 'plank'] }
];
function shareRoutine(r) {
  const data = { app: 'Kcalma-routine', v: 1, name: r.name, items: r.items.map(it => ({ k: it.k, m: it.m, n: it.n, ss: !!it.ss, rest: it.rest || 0, sets: it.sets })) };
  download(`${r.name.replace(/[^\w]+/g, '_') || 'rutina'}.kcalma-rutina.json`, JSON.stringify(data), 'application/json');
}
function importRoutine() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
  i.onchange = async () => {
    try {
      const j = JSON.parse(await i.files[0].text()); if (j.app !== 'Kcalma-routine' || !Array.isArray(j.items)) throw 0;
      const r = { id: 'rt' + uid(), name: String(j.name || 'Rutina').slice(0, 60), cat: '', items: j.items.map(it => ({ k: String(it.k), m: String(it.m || 'full'), n: String(it.n || ''), ss: !!it.ss, rest: +it.rest || 0, sets: (it.sets || []).map(z => ({ r: +z.r || 10, kg: +z.kg || 0, rir: z.rir === undefined ? '' : z.rir })) })) };
      S.routines.push(r); save(); render(); toast('✓ ' + t('saved')); routineSheet(r.id);
    } catch (e) { toast(t('badfile')); }
  };
  i.click();
}
function categorySheet(cid) {
  const c = (S.rtCats || []).find(x => x.id === cid); if (!c) return;
  const sh = openSheet(c.name, '', { tall: true, onClose: render });
  const draw = () => {
    const rs = rtSorted().filter(r => r.cat === cid);
    sh.body.innerHTML = `<div class="card"><button class="row" style="width:100%" data-cnew><span class="thumb">＋</span><span class="grow brand" style="text-align:left">${t('rtnewin')}</span></button><button class="row" style="width:100%;border:0" data-cadd><span class="thumb">🗂️</span><span class="grow brand" style="text-align:left">${t('rtaddexist')}</span></button></div>
      ${rs.length ? `<div class="card" id="rl">${rs.map(r => rtRow(r, true)).join('')}</div><p class="muted small center">${t('rtsh2')}</p>` : `<p class="muted center">${t('rtempty')}</p>`}`;
    sh.body.querySelector('[data-cnew]').onclick = () => askText(t('newroutine'), t('addname'), '', n => { const r = { id: 'rt' + uid(), name: n.trim() || t('newroutine'), items: [], cat: cid }; S.routines.push(r); save(); draw(); routineSheet(r.id); });
    sh.body.querySelector('[data-cadd]').onclick = () => { const others = rtSorted().filter(r => r.cat !== cid); if (!others.length) { toast(t('noroutines')); return; } actionSheet(t('rtaddexist'), others.map(r => ({ label: r.name + (r.cat && (S.rtCats || []).find(x => x.id === r.cat) ? ' · ' + S.rtCats.find(x => x.id === r.cat).name : ''), run: () => { r.cat = cid; save(); draw(); } }))); };
    sh.body.querySelectorAll('[data-routine]').forEach(r => r.onclick = e => { if (e.target.closest('[data-rfav]')) return; routineSheet(r.dataset.routine); });
    sh.body.querySelectorAll('[data-rfav]').forEach(b => b.onclick = e => { e.stopPropagation(); const r = S.routines.find(x => x.id === b.dataset.rfav); if (r) { r.fav = !r.fav; save(); draw(); } });
    const card = sh.body.querySelector('#rl'); if (!card) return;
    makeSwipeDelete([...sh.body.querySelectorAll('[data-routine]')], row => { askConfirm(t('delroutine') + '?', () => { const id = row.dataset.routine; S.routines = S.routines.filter(x => x.id !== id); planDropRoutine(id); save(); draw(); }); });
    makeSortable(card, '.swrap[data-sid]', '[data-grip]', ids => { S.routines.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); save(); }, true);
  };
  sh.refresh = draw; draw();
}
function savedRoutinesSheet() {
  const sh = openSheet(t('savedroutines'), '', { tall: true, onClose: render });
  const draw = () => {
    sh.body.innerHTML = S.routines.length ? `${S.routines.length > 3 ? `<input type="search" id="rtq" placeholder="${t('rsearch')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="margin-bottom:12px">` : ''}<div class="card" id="rl">${rtSorted().map(r => rtRow(r, true)).join('')}</div><p class="muted small center">${t('rtsh2')}</p>` : `<p class="muted center">${t('noroutines')}</p>`;
    const qq = sh.body.querySelector('#rtq'); if (qq) qq.oninput = () => { const v = norm(qq.value).trim(); sh.body.querySelectorAll('.swrap').forEach(w => { w.style.display = !v || norm(w.textContent).includes(v) ? '' : 'none'; }); };
    sh.body.querySelectorAll('[data-routine]').forEach(r => r.onclick = e => { if (e.target.closest('[data-grip],[data-rfav]')) return; routineSheet(r.dataset.routine); });
    sh.body.querySelectorAll('[data-rfav]').forEach(b => b.onclick = e => { e.stopPropagation(); const r = S.routines.find(x => x.id === b.dataset.rfav); if (r) { r.fav = !r.fav; save(); draw(); } });
    const card = sh.body.querySelector('#rl'); if (!card) return;
    makeSwipeDelete([...sh.body.querySelectorAll('[data-routine]')], row => { askConfirm(t('delroutine') + '?', () => { const id = row.dataset.routine; S.routines = S.routines.filter(x => x.id !== id); planDropRoutine(id); save(); draw(); }); });
    makeSortable(card, '.swrap[data-sid]', '[data-grip]', ids => { S.routines.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); save(); }, true);
  };
  sh.refresh = draw; draw();
}
function savedWorkoutsSheet(pick) {
  const sh = openSheet(t('savedworkouts'), '', { tall: true });
  let open = null;
  const rrow = r => `<button class="row" style="width:100%" data-go="${r.id}"><span class="thumb">🏋️</span><span class="grow" style="text-align:left">${r.fav ? '★ ' : ''}${esc(r.name)}<div class="muted small">${r.items.length} ${t('exercises')}</div></span><span class="brand bold">${t('trainstart')}</span></button>`;
  const draw = () => {
    const cats = S.rtCats || [], loose = rtSorted().filter(r => !cats.some(c => c.id === r.cat));
    sh.body.innerHTML = !S.routines.length ? `<p class="muted center">${t('noroutines')}</p>` :
      (cats.some(c => S.routines.some(r => r.cat === c.id)) ? `<h2>${t('rtcats')}</h2><div class="card">${cats.map(c => { const rs = rtSorted().filter(r => r.cat === c.id); return rs.length ? `<button class="row" style="width:100%" data-c="${c.id}"><span class="thumb">📁</span><span class="grow bold" style="text-align:left">${esc(c.name)}<div class="muted small">${rs.length} 🏋️</div></span><span class="muted">${open === c.id ? '⌄' : '›'}</span></button>${open === c.id ? `<div style="margin-left:14px;border-left:2px solid var(--line);padding-left:8px">${rs.map(rrow).join('')}</div>` : ''}` : ''; }).join('')}</div>` : '') +
      (loose.length ? `<h2>${t('routines')}</h2><div class="card">${loose.map(rrow).join('')}</div>` : '');
    sh.body.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { open = open === b.dataset.c ? null : b.dataset.c; draw(); });
    sh.body.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const r = S.routines.find(x => x.id === b.dataset.go); sh.close(); if (pick) pick(r); else startSession(r); });
  };
  draw();
}
function trainToday(d) {
  return trainToday0(d);
}
const sesOf = w => S.sessions.find(x => x.id === w.sid) || S.sessions.find(x => x.day === w.day && x.name === w.name && Math.abs(x.ts - w.ts) < 60000);
function activityDetail(w) {
  const ses = sesOf(w);
  if (ses) { sessionDetail(ses.id); return; }
  const sh = openSheet(esc(w.name) || t('wp_t' + w.type), `<div class="card"><div class="row"><div class="grow">${t('wp_t' + w.type)}</div></div><div class="row"><div class="grow">${t('duration')}</div><div>${fmtMin(w.min)}</div></div><div class="row"><div class="grow">${t('intensity')}</div><div>${t('wp_i' + w.int)}</div></div><div class="row"><div class="grow">${t('exburned')}</div><div class="bold">${r0(w.kcal)} kcal</div></div><div class="row" style="border:0"><div class="grow">${parseDay(w.day).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' })}</div></div></div><p class="muted small center">${t('burnedhow')}</p>`);
}
function burnedSheet(day) {
  const sh = openSheet(t('exburned'), '', { onClose: render });
  const draw = () => {
    const ws = S.workouts.filter(w => w.day === day).sort((a, b) => a.ts - b.ts), tot = ws.reduce((a, w) => a + w.kcal, 0);
    sh.body.innerHTML = `<div class="card center"><div class="big" style="font-size:40px;font-weight:800">${r0(tot)} <span style="font-size:18px">kcal</span></div><div class="muted small">${ws.length} ${t('activities')}</div></div>
      ${ws.length ? `<div class="card">${ws.map(w => { const ses = sesOf(w); return `<div class="row"><button class="grow" data-bo="${w.id}" style="text-align:left">${esc(w.name) || t('wp_t' + w.type)}<div class="muted small">${t('wp_t' + w.type)} · ${fmtMin(w.min)} · ${t('wp_i' + w.int)}${ses ? ` · ${ses.items.reduce((a, i) => a + i.sets.length, 0)} ${t('setsdone')}` : ''}</div></button><div class="bold">${r0(w.kcal)} kcal</div><span class="muted">›</span><button class="red" data-bd="${w.id}">✕</button></div>`; }).join('')}</div>` : `<p class="muted center">${t('noburned')}</p>`}
      <p class="muted small center">${t('burnedhow')}</p>`;
    sh.body.querySelectorAll('[data-bo]').forEach(b => b.onclick = () => activityDetail(S.workouts.find(w => w.id === b.dataset.bo)));
    sh.body.querySelectorAll('[data-bd]').forEach(b => b.onclick = () => { const w = S.workouts.find(x => x.id === b.dataset.bd), ses = w && sesOf(w); const go = () => { S.workouts = S.workouts.filter(x => x.id !== b.dataset.bd); if (ses) S.sessions = S.sessions.filter(x => x.id !== ses.id); save(); draw(); }; if (ses) askConfirm(t('delboth'), go); else go(); });
  };
  draw();
}
// plans d'entrenament d'un dia: llista d'entrades {k:'r', id} (rutina) o {k:'a', id, type, name, min, int} (activitat)
const planOf = day => { const p = (S.trainPlan || {})[day]; return !p ? [] : Array.isArray(p) ? p : [{ k: 'r', id: p }]; };
function planSet(day, arr) { S.trainPlan = S.trainPlan || {}; if (arr.length) S.trainPlan[day] = arr; else delete S.trainPlan[day]; save(); }
function planAddRoutine(day, id) { const a = planOf(day).slice(); if (!a.some(e => e.k === 'r' && e.id === id)) { a.push({ k: 'r', id }); planSet(day, a); } }
function planAddActivity(day, act) { const a = planOf(day).slice(); a.push(Object.assign({ k: 'a', id: uid() }, act)); planSet(day, a); }
function planRemove(day, idx) { const a = planOf(day).slice(); a.splice(idx, 1); planSet(day, a); }
function planDropRoutine(id) { Object.keys(S.trainPlan || {}).forEach(k => planSet(k, planOf(k).filter(e => !(e.k === 'r' && e.id === id)))); }
const rtSorted = () => S.routines.slice().sort((a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0));
function templatesSheet() {
  const sh = openSheet(t('templ'), '', { tall: true, onClose: render });
  const mine = tp => S.routines.find(r => r.tpl === tp.n);
  const draw = () => {
    sh.body.innerHTML = `<p class="muted small">${t('templh')}</p><div class="card">${RT_TEMPL.map((tp, i) => { const m = mine(tp); return `<div class="row" style="align-items:flex-start"><div class="grow"><div class="bold">${esc(tp.n)}</div><div style="display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:4px">${tp.k.map(k => `<button data-tinfo="${k}" class="brand" style="font-size:14px;padding:2px 0;text-align:left">ⓘ ${esc(LIBMAP[k] ? LIBMAP[k][2 + LI[S.lang]] : k)}</button>`).join('')}</div></div><button class="muted" data-tfav="${i}" style="font-size:22px;padding:4px 8px">${m && m.fav ? '★' : '☆'}</button>${m ? `<span class="brand bold small" style="padding:10px 4px">✓ ${t('inmine')}</span>` : `<button class="btn small" data-tadd="${i}">＋ ${t('addmine')}</button>`}</div>`; }).join('')}</div>`;
    sh.body.querySelectorAll('[data-tinfo]').forEach(b => b.onclick = () => exInfoSheet(b.dataset.tinfo));
    sh.body.querySelectorAll('[data-tadd]').forEach(b => b.onclick = () => { makeTemplRoutine(RT_TEMPL[+b.dataset.tadd]); toast('✓ ' + t('inmine')); draw(); });
    sh.body.querySelectorAll('[data-tfav]').forEach(b => b.onclick = () => { const tp = RT_TEMPL[+b.dataset.tfav]; let r = mine(tp); if (!r) r = makeTemplRoutine(tp); r.fav = !r.fav; save(); draw(); });
  };
  draw();
}
function makeTemplRoutine(tp) { const r = { id: 'rt' + uid(), name: tp.n, tpl: tp.n, cat: '', items: tp.k.map(k => Object.assign(libEx(LIBMAP[k]), { sets: [0, 1, 2].map(() => ({ r: tp.r, kg: 0, rir: '' })), ss: false, rest: 0 })).filter(x => x.k) }; S.routines.push(r); save(); return r; }
function addTrainingFlow(day, after) {
  const fin = () => { render(); if (after) after(); };
  actionSheet(t('addtrain'), [
    { label: '📋 ' + t('templ'), run: () => setTimeout(() => actionSheet(t('templ'), RT_TEMPL.map(tp => ({ label: tp.n, run: () => { const r = makeTemplRoutine(tp); planAddRoutine(day, r.id); fin(); } }))), 250) },
    { label: '🗂️ ' + t('savedroutines'), run: () => setTimeout(() => S.routines.length ? savedWorkoutsSheet(r => { planAddRoutine(day, r.id); fin(); }) : toast(t('noroutines')), 250) },
    { label: '✏️ ' + t('trainfree2b'), run: () => setTimeout(() => askText(t('trainfree'), t('addname'), '', n => { const r = { id: 'rt' + uid(), name: n.trim() || t('trainfree'), items: [], cat: '' }; S.routines.push(r); planAddRoutine(day, r.id); render(); if (after) after(); routineSheet(r.id); }), 250) },
    { label: '🏃 ' + t('otheract'), run: () => setTimeout(() => workoutSheet({ plan: true, onSave: act => { planAddActivity(day, act); fin(); } }), 250) }
  ]);
}
const planRowHTML = (e, i) => { if (e.k === 'r') { const r = S.routines.find(x => x.id === e.id); return r ? `<div class="row"><div class="thumb">🏋️</div><div class="grow">${esc(r.name)}<div class="muted small">${r.items.length} ${t('exercises')}</div></div><button class="red" data-trdel="${i}">✕</button></div>` : ''; }
  return `<div class="row"><div class="thumb">🏃</div><div class="grow">${esc(e.name) || t('wp_t' + e.type)}<div class="muted small">${t('wp_t' + e.type)} · ${fmtMin(e.min)} · ${t('wp_i' + e.int)}</div></div><button class="red" data-trdel="${i}">✕</button></div>`; };
function trainToday0(d) {
  const plan = planOf(d);
  const rDone = id => S.sessions.some(x => x.day === d && x.routineId === id && S.workouts.some(w => sesOf(w) && sesOf(w).id === x.id));
  const firstPending = plan.findIndex(e => e.k === 'r' && S.routines.some(r => r.id === e.id) && !rDone(e.id));
  const cards = plan.map((e, i) => {
    if (e.k === 'r') {
      const r = S.routines.find(x => x.id === e.id); if (!r) return '';
      normItems(r.items);
      const done = rDone(r.id), cont = S.draft && S.draft.routineId === r.id;
      if (done || i !== firstPending) return `<div class="card" style="padding:10px 16px"><div class="row" style="border:0;padding:0"><div class="grow ${done ? 'muted' : ''}">${done ? '✅' : '⏭️'} ${esc(r.name)}<div class="muted small">${done ? t('actdone') : t('nextup')}</div></div><button class="red" data-trm="${i}" style="font-size:22px" aria-label="${t('rmtoday')}">✕</button></div></div>`;
      return `<div class="card"><div class="row" style="border:0;padding:0 0 6px"><div class="grow bold" style="font-size:18px">${esc(r.name)} ${done ? '✅' : ''}</div><button class="red" data-trm="${i}" style="font-size:22px" aria-label="${t('rmtoday')}">✕</button></div>
        ${r.items.map(it => `<div class="row small"><div class="grow">${esc(exLabel(it))}</div><div class="muted">${it.sets.length} × ${esc([...new Set(it.sets.map(z => z.r))].join('/'))}</div></div>`).join('')}
        ${r.items.length ? `<button class="btn primary" data-tgo="${r.id}" style="margin-top:10px">${cont ? t('traincont') : t('trainstart')}</button>` : `<button class="btn primary" data-ted="${r.id}" style="margin-top:10px">${t('addexercises')}</button>`}</div>`;
    }
    const adone = S.workouts.some(w => w.aid === e.id);
    return `<div class="card"><div class="row" style="border:0;padding:0 0 6px"><div class="grow"><div class="bold" style="font-size:18px">🏃 ${esc(e.name) || t('wp_t' + e.type)} ${adone ? '✅' : ''}</div><div class="muted small">${t('wp_t' + e.type)} · ${fmtMin(e.min)} · ${t('wp_i' + e.int)} · ~${r0(burnedKcal(e.type, e.min, e.int, e.name))} kcal</div></div><button class="red" data-trm="${i}" style="font-size:22px" aria-label="${t('rmtoday')}">✕</button></div>
      <button class="btn ${adone ? '' : 'primary'}" data-adone="${i}" style="margin-top:6px">${adone ? '✅ ' + t('actdone') : '✓ ' + t('actmark')}</button></div>`;
  }).join('');
  if (!cards) return S.draft ? `<div class="card">${S.draft ? `<div class="bold" style="font-size:18px">${esc(S.draft.name)}</div><p></p><button class="btn primary" id="trainPick">${t('traincont')}</button>` : ''}</div>` : `<button class="btn" id="addTrain" style="width:100%;margin-bottom:10px">＋ ${t('addtrain')}</button>`;
  return `<h2>${t('traintoday')}</h2>${cards}<button class="btn" id="addTrain" style="width:100%;margin-bottom:10px">＋ ${t('addtrain')}</button>`;
}
const recipeByTitle = ti => (S.recipes.concat(RECIPES).find(r => r.name === ti) || {}).id;
function plannedRow(p) {
  const rc = p.recipe && (p.rid || recipeByTitle(p.title));
  return `<div class="row"><div class="grow" ${rc ? `data-prec="${rc.id || rc}" style="cursor:pointer"` : ''}>${rc ? '📖 ' : ''}${esc(p.title)}<div class="muted small">${t(p.type)} · ${r0(p.kcal)} kcal${rc ? ' · ' + t('tapview') : ''}</div></div><button class="btn small" data-eat="${p.id}">${t('markeaten')}</button><button class="red" data-unplan="${p.id}" style="font-size:22px">✕</button></div>`;
}
function bindPlanned(root) {
  root.querySelectorAll('[data-prec]').forEach(el => el.onclick = () => { const r = S.recipes.concat(RECIPES).find(x => x.id === el.dataset.prec); if (r) recipeSheet(r); });
  root.querySelectorAll('[data-eat]').forEach(b => b.onclick = () => mutate(null, () => markEaten(S.planned.find(x => x.id === b.dataset.eat))));
  root.querySelectorAll('[data-unplan]').forEach(b => b.onclick = () => mutate(null, () => { S.planned = S.planned.filter(x => x.id !== b.dataset.unplan); }));
}
function putFav(f, day, m) { const e = fromItems(f.items.map(i => Object.assign({}, i, { id: uid() })), { day, type: m, title: f.name, recipe: false }); if (day !== today()) e.ts = parseDay(day).getTime() + 12 * 3600e3; addMealEntry(e); consumePantry(e.items); }
function favMealsSheet(day, meal) {
  const sh = openSheet(t('favmeals'), '');
  const draw = () => {
    sh.body.innerHTML = S.favMeals.length ? `<div class="card">${S.favMeals.map(f => `<div class="row"><button class="grow" data-add="${f.id}" style="text-align:left">${esc(f.name)}<div class="muted small">${r0(f.items.reduce((a, i) => a + i.k * i.g / 100, 0))} kcal · ${f.items.length}</div></button><button class="muted" data-hab="${f.id}" style="font-size:20px;padding:4px 8px" title="${t('habit')}">${Object.values(S.habit || {}).includes(f.id) ? '⭐' : '☆'}</button><button class="red" data-del="${f.id}" style="font-size:22px">✕</button></div>`).join('')}</div><p class="muted small center">${t('habhint')}</p>` : `<p class="muted center">${t('none')}</p>`;
    sh.body.querySelectorAll('[data-hab]').forEach(b => b.onclick = () => actionSheet(t('habit'), MEALS.map(m => ({ label: t(m) + ((S.habit || {})[m] === b.dataset.hab ? ' ✓' : ''), run: () => { S.habit = S.habit || {}; if (S.habit[m] === b.dataset.hab) delete S.habit[m]; else S.habit[m] = b.dataset.hab; save(); draw(); } }))));
    sh.body.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const f = S.favMeals.find(x => x.id === b.dataset.add);
      const put = m => { sh.close(); mutate(null, () => { const e = fromItems(f.items.map(i => Object.assign({}, i, { id: uid() })), { day, type: m, title: f.name, recipe: false }); if (day !== today()) e.ts = parseDay(day).getTime() + 12 * 3600e3; addMealEntry(e); consumePantry(e.items); }); };
      if (meal) put(meal); else actionSheet(f.name, MEALS.map(m => ({ label: t(m), run: () => put(m) }))); });
    sh.body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { S.favMeals = S.favMeals.filter(x => x.id !== b.dataset.del); save(); draw(); });
  };
  draw();
}
function dayMenu(day, meal) {
  const hab = meal && (S.habit || {})[meal] && S.favMeals.find(f => f.id === S.habit[meal]);
  const acts = (hab ? [{ label: '⭐ ' + hab.name, run: () => mutate(null, () => putFav(hab, day, meal)) }] : []).concat([{ label: t('addfood'), run: () => addFoodFlow(day, meal) }, { label: t('addrecipe'), run: () => addRecipeFlow(day, meal) }, { label: t('quick'), run: () => quickFlow(day, meal) }]).concat(S.favMeals.length ? [{ label: t('favmeals'), run: () => favMealsSheet(day, meal) }] : []);
  return acts;
}
function bindToday() {
  const d = today(), y = addDays(d, -1);
  app.querySelector('[data-ring]').onclick = () => {
    const acts = dayMenu(d, null); if (mealsOn(y).length) acts.push({ label: t('copyday'), run: () => copyMeals(y, d) });
    actionSheet(t('addfood'), acts);
  };
  app.querySelectorAll('[data-meal]').forEach(el => el.onclick = () => {
    const m = el.dataset.meal;
    if (!(eatenType(d, m) > 0 || mealsOn(d).some(x => x.type === m))) { addFoodFlow(d, m); return; }
    const acts = dayMenu(d, m);
    if (mealsOn(y).some(x => x.type === m)) acts.push({ label: t('copymeal'), run: () => copyMeals(y, d, m) });
    if (eatenType(d, m) > 0 || mealsOn(d).some(x => x.type === m)) acts.push({ label: t('detail'), run: () => mealDetail(d, m) });
    actionSheet(t(m), acts);
  });
  app.querySelectorAll('[data-supp]').forEach(b => b.onclick = () => { const l = S.suppLog[d] = S.suppLog[d] || []; const i = l.indexOf(b.dataset.supp); if (i >= 0) l.splice(i, 1); else l.push(b.dataset.supp); save(); render(); });
  bindPlanned(app);
  app.querySelectorAll('[data-tgo]').forEach(b => b.onclick = () => { const r = S.routines.find(x => x.id === b.dataset.tgo); if (!r) return; if (S.draft && S.draft.routineId === r.id) sessionSheet(); else startSession(r); });
  app.querySelectorAll('[data-ted]').forEach(b => b.onclick = () => routineSheet(b.dataset.ted));
  app.querySelectorAll('[data-trm]').forEach(b => b.onclick = () => { askConfirm(t('rmtodayask'), () => { planRemove(d, +b.dataset.trm); render(); }); });
  app.querySelectorAll('[data-adone]').forEach(b => b.onclick = () => { const e = planOf(d)[+b.dataset.adone]; if (!e) return; const ex = S.workouts.find(w => w.aid === e.id); if (ex) S.workouts = S.workouts.filter(w => w !== ex); else S.workouts.push({ id: uid(), day: d, ts: Date.now(), type: e.type, min: e.min, int: e.int, name: e.name || '', aid: e.id, kcal: burnedKcal(e.type, e.min, e.int, e.name) }); save(); render(); });
  const at = app.querySelector('#addTrain'); if (at) at.onclick = () => addTrainingFlow(d);
  const bu = app.querySelector('[data-burned]'); if (bu) bu.onclick = () => burnedSheet(d);
  const ea = app.querySelector('[data-exadd]'); if (ea) ea.onclick = () => workoutSheet();
  const fw = app.querySelector('#freeW'); if (fw) fw.onclick = () => startSession(null);
  const dd = app.querySelector('#draftDel'); if (dd) dd.onclick = () => { askConfirm(t('discardask'), () => { S.draft = null; save(); render(); }); };
  const mpb = app.querySelector('#mealPlanBtn'); if (mpb) mpb.onclick = mealPlanSheet;
  const dg = app.querySelector('#draftGo'); if (dg) dg.onclick = () => sessionSheet();
  const tp = app.querySelector('#trainPick'); if (tp) tp.onclick = () => sessionSheet();
  const bk = app.querySelector('#bknow'); if (bk) { bk.onclick = () => exportBackup(); app.querySelector('#bklater').onclick = () => { S.backupSnooze = Date.now() + 3 * 864e5; save(); render(); }; }
  app.querySelectorAll('[data-water]').forEach(b => b.onclick = () => { S.water[d] = Math.max((S.water[d] || 0) + +b.dataset.water, 0); save(); render(); });
}

