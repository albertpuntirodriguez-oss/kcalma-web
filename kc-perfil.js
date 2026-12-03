'use strict';
// --- Perfil ---
function viewProfile() {
  return `<h1>${t('profile')}</h1><div class="seg">${['calendar', 'goals'].map(k => `<button data-pt="${k}" class="${PTAB === k ? 'on' : ''}">${t(k === 'calendar' ? 'progtab' : k)}</button>`).join('')}</div><div id="pt"></div>`;
}
function bindProfile() {
  app.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => { PTAB = b.dataset.pt; render(); });
  const host = app.querySelector('#pt');
  if (PTAB === 'goals') goalsView(host); else { host.innerHTML = '<div id="pevo"></div><div id="pcal"></div><div id="pwk"></div>'; evolutionView(host); calendarView(host.querySelector('#pcal')); }
}
function dayStatus(k) {
  const td = today(), s = sums(k).k, target = targetFor(k);
  if (k > td) return plannedKcal(k) > 0 ? { c: 'var(--accent)', pct: Math.min(plannedKcal(k) / target, 1) } : { c: 'var(--unlit)', pct: 0 };
  if (k === td) return { c: 'var(--accent)', pct: Math.min((s + plannedKcal(k)) / target, 1) };
  if (s <= 0) return { c: 'var(--unlit)', pct: 0 };
  const pct = Math.min(s / target, 1);
  if (S.exceptions[k] !== undefined) return { c: '#c294fa', pct: Math.max(pct, .02) };
  if (Math.abs(s - target) <= S.margin) return { c: '#66cc85', pct };
  const g = S.profile ? S.profile.goal : null, over = s > target;
  // pèrdua: vermell si menges de més; guanyar múscul: vermell si menges de menys; mantenir: vermell als dos costats
  let red;
  if (g === null) red = over; else if (isLoss(g)) red = over; else if (g === 3) red = !over; else red = true;
  return { c: red ? '#ff6b6b' : '#ffb84d', pct };
}
let CALOPEN = false, WEEKOFF = 0, SWIPED = 0;
function dayCell(k) {
  const st = dayStatus(k), C = 2 * Math.PI * 44;
  return `<button class="day ${k === today() ? 'today' : ''}" data-day="${k}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" style="stroke:var(--line)" stroke-width="7"/>${st.pct > 0 ? `<circle cx="50" cy="50" r="44" fill="none" style="stroke:${st.c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C * st.pct).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/>` : (k > today() ? '' : `<circle cx="50" cy="50" r="44" fill="none" style="stroke:${st.c}" stroke-width="7" opacity=".5"/>`)}</svg><span>${+k.slice(8)}</span></button>`;
}
function calendarView(host) {
  const dows = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: 'short' }).slice(0, 2));
  if (!CALOPEN) {   // tira de dies que es llisca dia a dia; si piques el quadrat, s'obre tot el mes
    const mon = (parseDay(today()).getDay() + 6) % 7, base = addDays(today(), -mon), RANGE = 70;
    const days = Array.from({ length: RANGE * 2 + 7 }, (_, i) => addDays(base, i - RANGE));
    host.innerHTML = `<div class="card" id="strip" style="padding:40px 6px 18px;position:relative"><div class="bold center" id="wkmonth" style="position:absolute;left:50px;right:80px;top:10px;font-size:17px"></div><button id="calprev" class="brand" aria-label="prev" style="position:absolute;left:8px;top:6px;font-size:24px;padding:2px 10px">‹</button><button id="calnext" class="brand" aria-label="next" style="position:absolute;right:46px;top:6px;font-size:24px;padding:2px 10px">›</button><button id="calinfo" class="brand" aria-label="info" style="position:absolute;right:12px;top:6px;font-size:22px;padding:4px 8px">ⓘ</button>
      <div id="wk" class="wkscroll">${days.map(k => `<div class="wkcol"><div class="dow">${esc(parseDay(k).toLocaleDateString(locale(), { weekday: 'short' }).slice(0, 2))}</div>${dayCell(k)}</div>`).join('')}</div>
      <div class="center" style="margin-top:10px;height:24px"><button id="caltoday" class="brand bold" style="font-size:15px;visibility:hidden">${t('todayd')}</button></div></div>`;
    host.querySelector('#calinfo').onclick = e => { e.stopPropagation(); openSheet('ⓘ', `<div class="card">${[['#66cc85', t('lg_ok')], ['#ff6b6b', t('lg_over')], ['#ffb84d', t('lg_under')], ['#c294fa', t('lg_exc')], ['var(--accent)', t('lg_today')]].map(([c, l]) => `<div class="row"><span style="width:22px;height:22px;border-radius:50%;border:4px solid ${c};flex:none"></span><div class="grow">${l}</div></div>`).join('')}</div><p class="muted small center">${t('openmonth')}</p><p class="muted small center">Kcalma v91</p>`); };
    const wk = host.querySelector('#wk'), colW = () => wk.firstElementChild.getBoundingClientRect().width;
    const monthName = k => parseDay(k).toLocaleDateString(locale(), { month: 'long' }).replace(/^./, c => c.toUpperCase());
    let raf = 0, visStart = RANGE;
    const upd = () => { const i = Math.min(Math.max(0, Math.round(wk.scrollLeft / colW())), days.length - 7); visStart = i; const vis = days.slice(i, i + 7); host.querySelector('#wkmonth').textContent = [...new Set([vis[0], vis[6]].map(monthName))].join(' – '); host.querySelector('#caltoday').style.visibility = vis.includes(today()) ? 'hidden' : 'visible'; };
    wk.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(upd); }, { passive: true });
    requestAnimationFrame(() => { wk.style.scrollBehavior = 'auto'; wk.scrollLeft = RANGE * colW(); upd(); wk.style.scrollBehavior = ''; });
    host.querySelectorAll('[data-day]').forEach(b => b.onclick = e => { e.stopPropagation(); daySheet(b.dataset.day); });
    host.querySelector('#calprev').onclick = e => { e.stopPropagation(); wk.scrollBy({ left: -7 * colW(), behavior: 'smooth' }); };
    host.querySelector('#calnext').onclick = e => { e.stopPropagation(); wk.scrollBy({ left: 7 * colW(), behavior: 'smooth' }); };
    host.querySelector('#caltoday').onclick = e => { e.stopPropagation(); wk.scrollTo({ left: RANGE * colW(), behavior: 'smooth' }); };
    host.querySelector('#strip').onclick = () => { CALOPEN = true; MONTH = days[visStart + 3].slice(0, 7); calendarView(host); };
    return;
  }
  const [Y, M] = MONTH.split('-').map(Number), first = new Date(Y, M - 1, 1), n = new Date(Y, M, 0).getDate();
  const off = (first.getDay() + 6) % 7;
  let cells = dows.map(d => `<div class="dow">${esc(d)}</div>`).join('') + '<div></div>'.repeat(off);
  for (let d = 1; d <= n; d++) cells += dayCell(`${Y}-${pad(M)}-${pad(d)}`);
  host.innerHTML = `<div class="monthnav"><button data-mn="-1">‹</button><span>${esc(first.toLocaleDateString(locale(), { month: 'long', year: 'numeric' }).replace(/^./, c => c.toUpperCase()))}</span><button data-mn="1">›</button></div><div class="card" style="padding:14px 12px"><div class="cal">${cells}</div></div><button class="btn" id="calclose" style="width:100%;margin-top:4px">${t('closemonth')}</button>`;
  host.querySelector('#calclose').onclick = () => { CALOPEN = false; calendarView(host); };
  host.querySelectorAll('[data-mn]').forEach(b => b.onclick = () => { const d = new Date(Y, M - 1 + +b.dataset.mn, 1); MONTH = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; render(); });
  host.querySelectorAll('[data-day]').forEach(b => b.onclick = () => daySheet(b.dataset.day));
}
function daySheet(day) {
  const fut = day > today();
  const sh = openSheet(parseDay(day).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, c => c.toUpperCase()), '', { onClose: render });
  const draw = () => {
    const s = sums(day), list = mealsOn(day), dw = S.weights.find(w => w.day === day), pk = plannedKcal(day), g = goalFor(day), ov = !!S.overrides[day];
    sh.body.innerHTML = `<div class="card"><div class="row"><div class="grow">${t('eaten')}</div><div>${r0(s.k)} kcal</div></div><div class="row"><div class="grow">${t('planned')}</div><div>${r0(pk)} kcal</div></div><div class="row"><div class="grow">${t('goal')}</div><div>${targetFor(day)} kcal</div></div><div class="row"><div class="grow">${t('available')}</div><div>${r0(targetFor(day) - s.k - pk)} kcal</div></div></div>
      <h2>${t('daygoals')}</h2><div class="card">${[['kcal', 'kcal'], ['protein', t('protein') + ' (g)'], ['carbs', t('carbs') + ' (g)'], ['fat', t('fat') + ' (g)']].map(([k, l]) => `<div class="row"><div class="grow">${l}</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="numeric" data-dg="${k}" value="${g[k]}" class="numbox"></div>`).join('')}
        ${ov ? `<button class="row" style="width:100%" id="dgreset"><span class="grow brand">${t('reset')}</span></button>` : ''}</div>
      <div class="card"><div class="row" style="border:0"><div class="grow">${t('exception')}<div class="muted small">${t('exceptionhint')}</div></div><input type="checkbox" id="exon" ${S.exceptions[day] !== undefined ? 'checked' : ''} style="width:26px;height:26px"></div>${S.exceptions[day] !== undefined ? `<input type="text" id="exnote" autocomplete="off" placeholder="${t('exnote')}" value="${esc(S.exceptions[day])}" style="margin-top:8px">` : ''}</div>
      <h2>${t('eaten')}</h2><div class="card">${list.map(m => `<div class="row"><button class="grow" data-edit="${m.type}" style="text-align:left">${esc(m.title)}<div class="muted small">${t(m.type)}</div></button><div class="bold">${r0(m.kcal)} kcal</div><button class="red" data-del="${m.id}">✕</button></div>`).join('') || `<p class="muted center">${t('noeaten')}</p>`}
      ${fut ? '' : `<button class="row" style="width:100%" data-a="food"><span class="thumb">＋</span><span class="grow">${t('addfood')}</span></button><button class="row" style="width:100%" data-a="quick"><span class="thumb">✏️</span><span class="grow">${t('quick')}</span></button>`}
      ${list.length ? `<button class="row" style="width:100%" data-a="delday"><span class="thumb">🗑️</span><span class="grow red">${t('delday')}</span></button>` : ''}
      ${!fut && day !== today() && list.length ? `<button class="row" style="width:100%" data-a="copy"><span class="thumb">⧉</span><span class="grow">${t('copytoday')}</span></button>` : ''}</div>
      <h2>${t('trainday')}</h2><div class="card">${planOf(day).map((e, i) => planRowHTML(e, i)).join('')}<button class="row" style="width:100%" data-addtrain><span class="thumb">＋</span><span class="grow brand" style="text-align:left">${t('addtrain')}</span></button></div>
      <h2>${t('planned')}</h2><div class="card">${plannedOn(day).map(p => plannedRow(p)).join('')}<button class="row" style="width:100%" data-a="plan"><span class="thumb">＋</span><span class="grow">${t('planmeal')}</span></button><p class="muted small" style="margin:6px 0 0">${t('plannothint')}</p></div>
      <h2>${t('dupday')}</h2><div class="card"><button class="row" style="width:100%" data-dup="d"><span class="thumb">⧉</span><span class="grow" style="text-align:left">${t('dupday')}</span></button><button class="row" style="width:100%" data-dup="w"><span class="thumb">⧉</span><span class="grow" style="text-align:left">${t('dupweek')}</span></button><p class="muted small" style="margin:6px 0 0">${t('duphint')}</p></div>
      ${fut ? '' : `<h2>${t('weight')}</h2><div class="card"><div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="w" placeholder="${t('weightday')}" value="${dw ? dw.kg : ''}"><span>kg</span><button class="btn" id="wsave">${t('save')}</button></div></div>`}`;
    sh.body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { mutate(null, () => { S.meals = S.meals.filter(x => x.id !== b.dataset.del); }); });
    sh.body.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => mealDetail(day, b.dataset.edit));
    sh.body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'food') addFoodFlow(day, null); if (a === 'quick') quickFlow(day, null); if (a === 'copy') copyMeals(day, today());
      if (a === 'delday') askConfirm(t('delaskday'), () => mutate(t('deleted'), () => { S.meals = S.meals.filter(m => m.day !== day); }));
      if (a === 'plan') actionSheet(t('planmeal'), [{ label: t('addfood'), run: () => addFoodFlow(day, null, true) }, { label: t('addrecipe'), run: () => addRecipeFlow(day, null, true) }]);
    });
    sh.body.querySelectorAll('[data-dg]').forEach(i => i.onchange = () => { const v = r0(num(i.value)); if (v > 0) mutate(null, () => { S.overrides[day] = scaleGoal(goalFor(day), i.dataset.dg, v); }); else draw(); });
    const rs = sh.body.querySelector('#dgreset'); if (rs) rs.onclick = () => mutate(null, () => { delete S.overrides[day]; });
    const eo = sh.body.querySelector('#exon'); eo.onchange = e => { if (e.target.checked) S.exceptions[day] = ''; else delete S.exceptions[day]; save(); draw(); render(); };
    const en = sh.body.querySelector('#exnote'); if (en) en.onchange = e => { S.exceptions[day] = e.target.value.trim(); save(); };
    sh.body.querySelectorAll('[data-trdel]').forEach(b => b.onclick = () => { planRemove(day, +b.dataset.trdel); draw(); render(); });
    const atb = sh.body.querySelector('[data-addtrain]'); if (atb) atb.onclick = () => addTrainingFlow(day, () => { draw(); });
    bindPlanned(sh.body);
    sh.body.querySelectorAll('[data-dup]').forEach(b => b.onclick = () => dupSheet(day, b.dataset.dup === 'w'));
    const ws = sh.body.querySelector('#wsave');
    if (ws) ws.onclick = () => { const v = num(sh.body.querySelector('#w').value); if (v > 20 && v < 400) { mutate(null, () => setWeight(day, v)); } };
  };
  draw();
  sh.refresh = draw;
}
function duplicateDay(from, to) {
  const fut = to > today();
  mealsOn(from).forEach(m => { const c = JSON.parse(JSON.stringify(m)); c.id = uid(); c.day = to; if (fut) { delete c.ts; planEntry(c); } else { c.ts = to === today() ? Date.now() : parseDay(to).getTime() + 12 * 3600e3; S.meals.push(c); } });
  plannedOn(from).forEach(p => { const c = JSON.parse(JSON.stringify(p)); delete c.id; c.day = to; planEntry(c); });
  const tp = planOf(from).map(e => e.k === 'a' ? Object.assign({}, e, { id: uid() }) : Object.assign({}, e));
  S.sessions.filter(x => x.day === from && x.routineId && S.routines.some(r => r.id === x.routineId)).forEach(x => { if (!tp.some(e => e.k === 'r' && e.id === x.routineId)) tp.push({ k: 'r', id: x.routineId }); });
  const cur = planOf(to).slice(); tp.forEach(e => { if (!(e.k === 'r' && cur.some(c => c.k === 'r' && c.id === e.id))) cur.push(e); });
  if (cur.length) planSet(to, cur);
  if (S.overrides[from]) S.overrides[to] = JSON.parse(JSON.stringify(S.overrides[from]));
}
function dupSheet(day, week) {
  const mon = d => addDays(d, -dowIdx(d));
  const sh = openSheet(week ? t('dupweek') : t('dupday'), `<p class="muted small">${week ? t('dupweekh') : t('duphint')}</p><div class="card"><input type="date" id="dd" value="${addDays(week ? mon(day) : day, week ? 7 : 1)}"></div><button class="btn primary" id="ddo">${t('dupgo')}</button>`);
  sh.body.querySelector('#ddo').onclick = () => {
    const v = sh.body.querySelector('#dd').value; if (!v) return;
    sh.close();
    mutate(t('copied'), () => {
      if (!week) { if (v !== day) duplicateDay(day, v); return; }
      const a = mon(day), b = mon(v); if (a === b) return;
      for (let i = 0; i < 7; i++) duplicateDay(addDays(a, i), addDays(b, i));
    });
  };
}
function setWeight(day, kg) { S.weights = S.weights.filter(w => w.day !== day).concat({ day, kg }); S.weights.sort((a, b) => a.day < b.day ? -1 : 1); }
let GSEL = -1;
function goalsView(host) {
  const dows = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: 'short' }).slice(0, 2));
  const own = GSEL >= 0 && S.week && S.week[GSEL];
  const cur = GSEL < 0 ? S.goals : (own || S.goals);
  host.innerHTML = `<div class="chips"><button class="chip ${GSEL < 0 ? 'on' : ''}" data-gs="-1">${t('general')}</button>${dows.map((d, i) => `<button class="chip ${GSEL === i ? 'on' : ''}" data-gs="${i}">${esc(d)}</button>`).join('')}</div>
    <div class="card">${GSEL >= 0 && !own ? `<p class="muted small" style="margin:0 0 6px">${t('samegen')}</p>` : ''}${[['kcal', 'kcal'], ['protein', t('protein') + ' (g)'], ['carbs', t('carbs') + ' (g)'], ['fat', t('fat') + ' (g)']].filter(([k]) => k === 'kcal' || !S.hideMacros).map(([k, label]) =>
    `<div class="row"><div class="grow">${label}</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="numeric" data-g="${k}" value="${cur[k]}" class="numbox"></div>`).join('')}
    ${own ? `<button class="row" style="width:100%" id="wkreset"><span class="grow brand">${t('reset')}</span></button>` : ''}
    ${S.hideMacros ? '' : `<div class="row"><div class="grow">${t('margin')}</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="numeric" data-margin value="${S.margin}" class="numbox"></div>`}
    <label class="row" style="border:0"><span class="grow">${t('showmacros')}</span><input type="checkbox" id="shm" ${S.hideMacros ? '' : 'checked'} style="width:26px;height:26px"></label></div><p class="muted small">${t('weekhint')}</p><p class="muted small">${t('goalshint')}</p><button class="btn" id="redo" style="width:100%;padding:14px">${t('plan')}</button>`;
  host.querySelector('#redo').onclick = () => onboarding(true);
  host.querySelectorAll('[data-gs]').forEach(b => b.onclick = () => { GSEL = +b.dataset.gs; goalsView(host); });
  const rs = host.querySelector('#wkreset'); if (rs) rs.onclick = () => { S.week[GSEL] = null; save(); goalsView(host); };
  host.querySelectorAll('[data-g]').forEach(i => i.onchange = () => {
    const v = r0(num(i.value)); if (v <= 0) { goalsView(host); return; }
    const g = scaleGoal(cur, i.dataset.g, v);   // si canvies les kcal, els macros es reparteixen en la mateixa proporció
    if (GSEL < 0) S.goals = g; else { S.week = S.week || Array(7).fill(null); S.week[GSEL] = g; }
    save(); goalsView(host);
  });
  const mg = host.querySelector('[data-margin]'); if (mg) mg.onchange = e => { S.margin = Math.max(0, r0(num(e.target.value))); save(); };
  host.querySelector('#shm').onchange = e => { S.hideMacros = !e.target.checked; save(); goalsView(host); };
}
function chartSVG() {
  const ws = [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1);
  const W = 340, H = 230, L = 10, R = 40, T = 22, B = 28;
  const vals = ws.map(w => w.kg).concat(S.weightGoal > 0 ? [S.weightGoal] : []);
  let lo = (vals.length ? Math.min(...vals) : 65) - 2, hi = (vals.length ? Math.max(...vals) : 85) + 2;
  const x0 = ws.length ? parseDay(ws[0].day).getTime() : Date.now() - 864e5, x1 = ws.length > 1 ? parseDay(ws[ws.length - 1].day).getTime() : x0 + 864e5;
  const X = ms => L + (ws.length > 1 ? (ms - x0) / (x1 - x0) : .5) * (W - L - R), Y = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}">`;
  const step = Math.max(1, Math.ceil((hi - lo) / 4 / 5) * 5 / 5);
  for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, y = Y(v); s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gl"/><text x="${W - R + 5}" y="${y + 4}" class="gt" font-size="11">${Math.round(v)}</text>`; }
  if (ws.length > 1) {
    const ticks = Math.min(3, ws.length - 1);
    for (let i = 0; i <= ticks; i++) { const ms = x0 + (x1 - x0) * i / ticks; s += `<text x="${X(ms)}" y="${H - 8}" class="gt" font-size="11" text-anchor="${i === 0 ? 'start' : i === ticks ? 'end' : 'middle'}">${new Date(ms).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}</text>`; }
    s += `<polyline fill="none" class="pl" stroke-width="2.5" stroke-linejoin="round" points="${ws.map(w => X(parseDay(w.day).getTime()).toFixed(1) + ',' + Y(w.kg).toFixed(1)).join(' ')}"/>`;
  }
  if (ws.length > 2) { const ma = ws.map(w => { const ms = parseDay(w.day).getTime(), win = ws.filter(z => { const m = parseDay(z.day).getTime(); return m <= ms && m > ms - 7 * 864e5; }); return [ms, win.reduce((a, z) => a + z.kg, 0) / win.length]; });
    s += `<polyline fill="none" class="ma" stroke-width="2.5" stroke-linejoin="round" points="${ma.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>`; }
  ws.forEach(w => { s += `<circle cx="${X(parseDay(w.day).getTime()).toFixed(1)}" cy="${Y(w.kg).toFixed(1)}" r="4" class="pt"/>`; });
  if (S.weightGoal > 0) { const y = Y(S.weightGoal); s += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gg" stroke-width="2.5" stroke-dasharray="8 5"/><text x="${W - R}" y="${y - 6}" text-anchor="end" class="ga" font-size="12" font-weight="600">${t('goal')} ${fmt1(S.weightGoal)} kg</text>`; }
  if (!ws.length) s += `<text x="${W / 2}" y="${H / 2}" class="gt" font-size="13" text-anchor="middle">${esc(t('noweights'))}</text>`;
  return s + '</svg>';
}
const SUPP_DOSE = { 'creatina': '5 g', 'proteina': '30 g', 'whey': '30 g', 'vitamina d': '1000 UI', 'omega': '1-2 càpsules', 'magnesi': '300 mg', 'multivitaminic': '1 comprimit', 'cafeina': '200 mg', 'bcaa': '5-10 g', 'colagen': '10 g', 'zinc': '15 mg', 'ferro': '14 mg', 'vitamina c': '500 mg', 'vitamina b12': '250 mcg', 'melatonina': '1 mg' };
const suppDose = n => { const k = norm(n); const m = Object.keys(SUPP_DOSE).find(x => k.includes(x)); return m ? SUPP_DOSE[m] : ''; };
function weekSummaryHTML() {
  const from = addDays(today(), -6), days = [...Array(7)].map((_, i) => addDays(from, i));
  const logged = days.filter(d => sums(d).k > 0), n = logged.length;
  const wk = S.weights.filter(w => w.day >= from).sort((a, b) => a.day < b.day ? -1 : 1), prev = S.weights.filter(w => w.day < from).sort((a, b) => a.day < b.day ? 1 : -1)[0];
  const start = prev ? prev.kg : wk.length ? wk[0].kg : null, endW = wk.length ? wk[wk.length - 1].kg : null, dw = start != null && endW != null ? endW - start : null;
  const inM = logged.filter(d => Math.abs(sums(d).k - targetFor(d)) <= S.margin).length;
  const trn = S.workouts.filter(w => w.day >= from && !S.sessions.some(x => x.day === w.day && x.name === w.name && w.type === 0)).length + S.sessions.filter(x => x.day >= from).length;
  const avg = f => n ? r0(logged.reduce((a, d) => a + sums(d)[f], 0) / n) : 0;
  return `<h2>${t('weeksum')}</h2><div class="card"><div class="stats" style="flex-wrap:wrap;gap:16px 22px"><div>${avg('k')}<span>${t('avgkcal')}</span></div><div>${inM}/${n}<span>${t('daysin')}</span></div><div>${avg('p')} g<span>${t('avgprot')}</span></div>
    <div>${dw == null ? '—' : (dw > 0 ? '+' : '') + fmt1(dw) + ' kg'}<span>${t('wchange')}</span></div><div>${trn}<span>${t('trainings')}</span></div><div>${n}/7<span>${t('logdays')}</span></div></div></div>`;
}
function milestoneHTML() {
  const ws = [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1); if (!S.weightGoal || ws.length < 2) return '';
  const start = ws[0].kg, cur = ws[ws.length - 1].kg, tot = start - S.weightGoal; if (!tot) return '';
  const pct = Math.max(0, Math.min(100, r0((start - cur) / tot * 100))), m = pct >= 100 ? 'mile100' : pct >= 75 ? 'mile75' : pct >= 50 ? 'mile50' : pct >= 25 ? 'mile25' : '';
  return `<div class="card"><div class="bold">${t('progress')}</div><div class="progress"><i style="width:${pct}%"></i></div><div class="small muted">${t('pctdone', pct, fmt1(start), fmt1(S.weightGoal))}</div>${m ? `<div class="bold" style="margin-top:6px">${t(m)}</div>` : ''}</div>`;
}
function lineSVG(pts, fy) {   // pts: [{ms, y}]
  const W = 340, H = 210, L = 10, R = 40, T0 = 18, B0 = 26, ys = pts.map(p => p.y), lo = Math.min(...ys) - 1, hi = Math.max(...ys) + 1;
  const x0 = pts[0].ms, x1 = pts.length > 1 ? pts[pts.length - 1].ms : x0 + 864e5;
  const X = ms => L + (pts.length > 1 ? (ms - x0) / (x1 - x0) : .5) * (W - L - R), Y = v => T0 + (1 - (v - lo) / (hi - lo || 1)) * (H - T0 - B0);
  let svg = `<svg class="chart" viewBox="0 0 ${W} ${H}">`;
  for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, y = Y(v); svg += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gl"/><text x="${W - R + 5}" y="${y + 4}" class="gt" font-size="11">${fy(v)}</text>`; }
  if (pts.length > 1) { svg += `<polyline fill="none" class="pl" stroke-width="2.5" stroke-linejoin="round" points="${pts.map(p => X(p.ms).toFixed(1) + ',' + Y(p.y).toFixed(1)).join(' ')}"/>`; const ticks = Math.min(3, pts.length - 1); for (let i = 0; i <= ticks; i++) { const ms = x0 + (x1 - x0) * i / ticks; svg += `<text x="${X(ms)}" y="${H - 8}" class="gt" font-size="11" text-anchor="${i === 0 ? 'start' : i === ticks ? 'end' : 'middle'}">${new Date(ms).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}</text>`; } }
  pts.forEach(p => { svg += `<circle cx="${X(p.ms).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4" class="pt"/>`; });
  return svg + '</svg>';
}
function bodyFatSheet() {
  let sex = (S.profile && S.profile.sex) || 'm';
  const sh = openSheet(t('bodyfat'), '', { onClose: render });
  const draw = () => {
    const rows = S.bodyfat.slice().sort((a, b) => a.day < b.day ? -1 : 1);
    sh.body.innerHTML = `${rows.length ? `<div class="card">${lineSVG(rows.map(r => ({ ms: parseDay(r.day).getTime(), y: r.pct })), v => fmt1(v) + '%')}</div>` : ''}
      <div class="lbl">${t('pickbody')}</div><div class="seg"><button data-sx="m" class="${sex === 'm' ? 'on' : ''}">${t('male')}</button><button data-sx="f" class="${sex === 'f' ? 'on' : ''}">${t('female')}</button></div>
      <div class="bodies">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<button class="bodyc" data-bi="${i}"><img src="body-${sex}${i + 1}.png" alt=""><b>${i + 1}</b><span>${t('bf' + i + (sex === 'f' ? 'f' : ''))}</span></button>`).join('')}</div>
      ${rows.length ? `<h2>${t('history')}</h2><div class="card">${rows.slice().reverse().map(r => `<div class="row"><div class="grow">${parseDay(r.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })}</div><div>${fmt1(r.pct)} %</div><button class="red" data-bd="${r.day}">✕</button></div>`).join('')}</div>` : ''}`;
    sh.body.querySelectorAll('[data-sx]').forEach(b => b.onclick = () => { sex = b.dataset.sx; draw(); });
    sh.body.querySelectorAll('[data-bi]').forEach(b => b.onclick = () => { const i = +b.dataset.bi; S.bodyfat = S.bodyfat.filter(x => x.day !== today()).concat({ day: today(), idx: i, pct: Math.min(BODYFAT[i] + (sex === 'f' ? 8 : 0), 48) }); save(); draw(); });
    sh.body.querySelectorAll('[data-bd]').forEach(b => b.onclick = () => { S.bodyfat = S.bodyfat.filter(x => x.day !== b.dataset.bd); save(); draw(); });
  };
  draw();
}
function progressPhotosSheet() {
  let view = 'front', sel = [];
  const sh = openSheet(t('pphotos'), '', { onClose: render });
  const draw = () => {
    const rows = S.pphotos.filter(p => p.view === view).sort((a, b) => a.day < b.day ? 1 : -1);
    sh.body.innerHTML = `<div class="seg">${['front', 'side', 'back'].map(v => `<button data-v="${v}" class="${view === v ? 'on' : ''}">${t(v === 'back' ? 'backv' : v)}</button>`).join('')}</div>
      <button class="btn" id="addpp" style="width:100%;padding:14px;margin-bottom:10px">＋ ${t('addpp')}</button>
      ${rows.length ? `<p class="muted small center">${t('pickpair')}</p><div class="pgrid">${rows.map(p => `<button data-p="${p.id}" style="position:relative;border-radius:10px;${sel.includes(p.id) ? 'outline:3px solid var(--accent)' : ''}">${photoImg(p.photo, 120).replace('width:120px;height:120px', 'width:100%;height:120px')}<span class="small" style="position:absolute;left:4px;bottom:4px;background:rgba(0,0,0,.6);color:#fff;border-radius:6px;padding:1px 5px">${parseDay(p.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: '2-digit' })}</span></button>`).join('')}</div>
        <button class="btn primary" id="cmp" style="margin-top:12px" ${sel.length === 2 ? '' : 'disabled'}>${t('compare')}</button><p></p><button class="btn danger" id="delp" style="width:100%" ${sel.length === 1 ? '' : 'disabled'}>${t('delete')}</button>` : `<p class="muted center">${t('nodata')}</p>`}`;
    sh.body.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { view = b.dataset.v; sel = []; draw(); });
    sh.body.querySelector('#addpp').onclick = () => pickPhoto(id => { S.pphotos.push({ id: uid(), day: today(), view, photo: id }); save(); draw(); });
    sh.body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const id = b.dataset.p; sel = sel.includes(id) ? sel.filter(x => x !== id) : sel.concat(id).slice(-2); draw(); });
    const c = sh.body.querySelector('#cmp'); if (c) c.onclick = () => { const [a, b] = sel.map(id => S.pphotos.find(p => p.id === id)).sort((x, y) => x.day < y.day ? -1 : 1);
      openSheet(t('compare'), `<div style="display:flex;gap:8px">${[a, b].map(p => `<div style="flex:1;text-align:center">${photoImg(p.photo, 200).replace('width:200px;height:200px', 'width:100%;height:340px')}<div class="small muted">${parseDay(p.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })}</div></div>`).join('')}</div>`); };
    const dp = sh.body.querySelector('#delp'); if (dp) dp.onclick = () => { const p = S.pphotos.find(x => x.id === sel[0]); S.pphotos = S.pphotos.filter(x => x.id !== p.id); phDel(p.photo); sel = []; save(); draw(); };
  };
  draw();
}
function goalPaceHTML() {
  const w = latestWeight(); if (!w || !S.weightGoal || !S.weightGoalDate) return '';
  const days = Math.max(Math.round((parseDay(S.weightGoalDate) - parseDay(today())) / 864e5), 1), diff = S.weightGoal - w;
  const kgw = diff / days * 7, kc = diff * 7700 / days, fast = Math.abs(kgw) > Math.max(w * 0.01, 0.75);
  return `<p class="muted small">${t(kc < 0 ? 'wglose' : 'wggain', fmt1(Math.abs(kgw)), r0(Math.abs(kc)))}</p>${fast ? `<p class="amber small">${t('wgfast')}</p>` : ''}`;
}
function evolutionView(host) {
  host.querySelector('#pevo').innerHTML = `<h2>${t('evolution')}</h2><div class="card" id="wchart">${S.weights.length ? (() => { const lw = [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1).slice(-1)[0]; return `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px"><b style="font-size:28px">${fmt1(lw.kg)} kg</b><span class="muted small">${parseDay(lw.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}</span></div>`; })() : ''}${chartSVG()}${S.weights.length > 2 ? `<p class="muted small center" style="margin:4px 0 0">${t('mavg')}</p>` : ''}<p class="muted small center" style="margin:4px 0 0">${t('tapchart')}</p></div>${milestoneHTML()}
    <div class="card"><div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="nw" placeholder="${t('weighttoday')}"><span>kg</span><button class="btn" id="nws">${t('save')}</button></div>
    <div class="field" style="margin-top:10px"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="gw" placeholder="${t('goalweight')}" value="${S.weightGoal > 0 ? S.weightGoal : ''}"><span>kg</span></div>
    ${S.weightGoal > 0 ? `<div class="row" style="border:0;margin-top:6px"><div class="grow">${t('wgdate')}</div><input type="checkbox" id="gdon" ${S.weightGoalDate ? 'checked' : ''} style="width:26px;height:26px"></div>
      ${S.weightGoalDate ? `<div class="field"><span class="muted small" style="white-space:nowrap">${t('wgwhen')}</span><input type="date" id="gdate" value="${S.weightGoalDate}" min="${today()}"></div>${goalPaceHTML()}` : ''}` : ''}</div>`;
  host.querySelector('#pwk').innerHTML = `${weekSummaryHTML()}
    <div class="card"><button class="row" style="width:100%;border:0" data-bf><span class="grow">${t('bodyfat')}${S.bodyfat.length ? `<div class="muted small">${fmt1(S.bodyfat.slice().sort((a, b) => a.day < b.day ? 1 : -1)[0].pct)} %</div>` : ''}</span><span class="muted">›</span></button></div>
    <div class="card"><button class="row" style="width:100%;border:0" data-pp><span class="grow">${t('pphotos')}<div class="muted small">${S.pphotos.length}</div></span><span class="muted">›</span></button></div>
`;
  host.querySelector('#wchart').onclick = weightDetailSheet;
  host.querySelector('#nws').onclick = () => { const v = num(host.querySelector('#nw').value); if (v > 20 && v < 400) mutate(null, () => setWeight(today(), v)); };
  host.querySelector('[data-bf]').onclick = bodyFatSheet; host.querySelector('[data-pp]').onclick = progressPhotosSheet;
  const gdon = host.querySelector('#gdon'); if (gdon) gdon.onchange = e => { S.weightGoalDate = e.target.checked ? addDays(today(), 90) : ''; save(); render(); };
  const gd = host.querySelector('#gdate'); if (gd) gd.onchange = e => { if (e.target.value) { S.weightGoalDate = e.target.value; save(); render(); } };
  host.querySelector('#gw').onchange = e => { S.weightGoal = Math.min(Math.max(num(e.target.value), 0), 250); save(); render(); };
}
function weightDetailSheet() {
  const sh = openSheet(t('wdetail'), '', { tall: true, onClose: render });
  const draw = () => {
    const asc = [...S.weights].sort((a, b) => a.day < b.day ? -1 : 1), list = asc.slice().reverse();
    sh.body.innerHTML = `<div class="card">${chartSVG()}</div>` + (list.length ? `<div class="card">${list.map((w, i) => { const prev = list[i + 1], dl = prev ? w.kg - prev.kg : null; return `<div class="row"><div class="grow">${parseDay(w.day).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' })}</div>${dl !== null ? `<div class="small ${dl > 0 ? 'amber' : dl < 0 ? 'brand' : 'muted'}">${dl > 0 ? '+' : ''}${fmt1(dl)}</div>` : ''}<div class="bold" style="min-width:70px;text-align:right">${fmt1(w.kg)} kg</div><button class="red" data-dw="${w.day}">✕</button></div>`; }).join('')}</div>` : `<p class="muted center">${t('nowd')}</p>`);
    sh.body.querySelectorAll('[data-dw]').forEach(b => b.onclick = () => { S.weights = S.weights.filter(w => w.day !== b.dataset.dw); save(); draw(); });
  };
  draw();
}

