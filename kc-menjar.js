'use strict';
// --- Menjar ---
let picker = null;
function viewFood() {
  return `<h1>${t('food')}</h1><div class="seg"><button data-ft="foods" class="${FOODTAB === 'foods' ? 'on' : ''}">${t('foods')}</button><button data-ft="recipes" class="${FOODTAB === 'recipes' ? 'on' : ''}">${t('recipes')}</button></div><div id="ft"></div>`;
}
let RCAT = null, HQ = '';
const recRow = r => `<div class="row" data-r="${esc(r.id)}" style="cursor:pointer">${recThumb(r)}<div class="grow">${esc(r.name)}</div>${((S.rnotes || {})[r.id] || {}).s ? `<span class="amber small">★${S.rnotes[r.id].s}</span>` : ''}<div class="muted small">${r0(recipeKcal(r))} kcal</div><button class="muted" data-rstar="${esc(r.id)}" style="font-size:20px;padding:4px 8px">${(S.favRecipes || []).includes(r.id) ? '★' : '☆'}</button></div>`;
function toggleFavRecipe(id) { S.favRecipes = S.favRecipes || []; const i = S.favRecipes.indexOf(id); if (i >= 0) S.favRecipes.splice(i, 1); else S.favRecipes.push(id); save(); }
let RSUB = 'fav', RFAV = false, RKSHOW = false, RSEC = {}, RQ = '', RK = 0, RLIM = 40, RREDRAW = null;
const RCATS = [['esmorzar', ['Esmorzars', 'Breakfasts', 'Desayunos']], ['dinar', ['Dinars', 'Lunches', 'Comidas']], ['sopar', ['Sopars', 'Dinners', 'Cenas']], ['berenar', ['Berenars', 'Snacks', 'Meriendas']], ['proteina', ['Altes en proteïna', 'High protein', 'Altas en proteína']], ['rapides', ['Ràpides (≤ 20 min)', 'Quick (≤ 20 min)', 'Rápidas (≤ 20 min)']], ['vegetarianes', ['Vegetarianes', 'Vegetarian', 'Vegetarianas']], ['carn', ['Carn', 'Meat', 'Carne']], ['peix', ['Peix i marisc', 'Fish and seafood', 'Pescado y marisco']], ['llegums', ['Llegums', 'Legumes', 'Legumbres']], ['pasta-arros', ['Pasta i arròs', 'Pasta and rice', 'Pasta y arroz']], ['amanides', ['Amanides', 'Salads', 'Ensaladas']], ['batuts', ['Batuts', 'Smoothies', 'Batidos']], ['postres', ['Postres saludables', 'Healthy desserts', 'Postres saludables']]];
const rcatName = id => { const bi = RCATS.find(x => x[0] === id); if (bi) return bi[1][LI[S.lang]]; const c = (S.rcats || []).find(x => x.id === id); return c ? c.name : ''; };
const recInCat = (r, id) => !id || (r.c || []).includes(id) || ((S.rcatMap || {})[r.id] || []).includes(id);
// la cerca troba receptes pel nom o per qualsevol ingredient
const recMatch = (r, q) => { if (!q) return true; const ws = norm(q).split(/\s+/).filter(Boolean); const hay = norm(r.name + ' ' + r.items.map(i => { const f = foodById(i.f); return f ? [f.name, f.nameCA, f.nameEN, f.alias].join(' ') : ''; }).join(' ')); return ws.every(w => hay.includes(w)) || fuzzyHay(ws, hay); };
const recSegHTML = () => '';
function recListHTML() {
  const all = S.recipes.concat(RECIPES), isFav = r => (S.favRecipes || []).includes(r.id);
  const ok = r => recInCat(r, RCAT) && recMatch(r, RQ) && (!RK || Math.abs(recipeKcal(r) - RK) <= 150) && (!RFAV || isFav(r));
  const force = RQ || RK || RCAT || RFAV;
  const mine = S.recipes.filter(ok), list = RECIPES.filter(ok); if (RK) list.sort((a, b) => Math.abs(recipeKcal(a) - RK) - Math.abs(recipeKcal(b) - RK));
  const sec = (k, title, inner, n, cls) => `<details class="fold ${cls || ''}" data-sec="${k}" ${force || RSEC[k] ? 'open' : ''}><summary>${title} · ${n}</summary>${inner}</details>`;
  const favadd = RFAV ? `<div class="card"><button class="row" style="width:100%" data-favadd><span class="thumb">⭐</span><span class="grow brand" style="text-align:left">${t('addfavs')}</span></button></div>` : '';
  let built;
  if (force) built = `<div class="card">${list.length ? list.slice(0, RLIM).map(recRow).join('') : `<p class="muted center">${t('none')}</p>`}${list.length > RLIM ? `<button class="row" style="width:100%" data-rmore><span class="grow brand center">${t('showmore')} (${list.length - RLIM})</span></button>` : ''}</div>`;
  else {
    const groups = ['esmorzar', 'dinar', 'berenar', 'sopar'], used = new Set();
    built = groups.map(g => { const l = list.filter(r => !used.has(r.id) && recInCat(r, g)); l.forEach(r => used.add(r.id)); return l.length ? sec('b-' + g, esc(rcatName(g)), `<div class="card">${l.map(recRow).join('')}</div>`, l.length, 'sub') : ''; }).join('');
    const rest = list.filter(r => !used.has(r.id));
    if (rest.length) built += sec('b-altres', t('Altres'), `<div class="card">${rest.map(recRow).join('')}</div>`, rest.length, 'sub');
  }
  return favadd + sec('mine', t('mineshort'), `<div class="card"><button class="row" style="width:100%" data-new><span class="thumb">＋</span><span class="grow brand" style="text-align:left">${t('newrecipe')}</span></button>${mine.map(recRow).join('')}</div>`, mine.length)
    + sec('built', t('builtshort'), built, list.length);
}
function recBodyHTML(sub) {
  if (RCAT && !rcatName(RCAT)) RCAT = null;
  const bar = RCAT ? `<div class="card"><button class="row" style="width:100%;border:0" data-reccats><span class="grow brand" style="text-align:left">‹ ${t('cats')} · ${esc(rcatName(RCAT))}</span><span data-rcclear class="muted" style="font-size:20px;padding:0 6px">✕</span></button></div>` : `<div class="card"><button class="row" style="width:100%;border:0" data-reccats><span class="thumb">📁</span><span class="grow" style="text-align:left">${t('cats')}</span><span class="muted">›</span></button></div>`;
  return `${bar}<div class="srow"><input type="search" id="rq" value="${esc(RQ)}" placeholder="${t('searchrec')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><button class="bcbtn ${RK || RKSHOW ? 'on' : ''}" data-rkt aria-label="kcal" style="font-size:12px;font-weight:700">kcal</button><button class="bcbtn ${RFAV ? 'on' : ''}" data-rfavt aria-label="${t('favshort')}" style="font-size:24px">${RFAV ? '★' : '☆'}</button></div>${RK || RKSHOW ? `<div class="field" style="margin-bottom:6px"><input type="text" id="rk" inputmode="numeric" autocomplete="off" value="${RK || ''}" placeholder="${t('kcalsearch')}"><span>kcal</span></div>${RK ? `<p class="muted small" style="margin:0 4px 10px">${t('kcalrange', RK - 150, RK + 150)}</p>` : ''}` : ''}<div id="reclist">${recListHTML()}</div>`;
}
function recCatsSheet() {
  const sh = openSheet(t('cats'), '', { tall: true, onClose: () => { RREDRAW && RREDRAW(); } });
  const all = S.recipes.concat(RECIPES);
  const draw = () => {
    sh.body.innerHTML = `<div class="card"><button class="row" style="width:100%" data-cp=""><span class="grow" style="text-align:left">${t('rall')}</span>${!RCAT ? '<b class="brand">✓</b>' : ''}</button>${RCATS.map(([id]) => `<button class="row" style="width:100%" data-cp="${id}"><span class="grow" style="text-align:left">${esc(rcatName(id))}<div class="muted small">${all.filter(r => recInCat(r, id)).length}</div></span>${RCAT === id ? '<b class="brand">✓</b>' : ''}</button>`).join('')}</div>
      <h2>${t('mycats')}</h2><div class="card">${(S.rcats || []).map(c => `<div class="row"><button class="grow" data-cp="${c.id}" style="text-align:left">${esc(c.name)}<div class="muted small">${all.filter(r => recInCat(r, c.id)).length}</div></button><button class="muted" data-cm="${c.id}" style="font-size:22px;padding:4px 10px">⋯</button></div>`).join('')}<button class="row" style="width:100%" data-cn><span class="thumb">＋</span><span class="grow brand" style="text-align:left">${t('newcat')}</span></button></div>`;
    sh.body.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => { RCAT = b.dataset.cp || null; sh.close(); });
    sh.body.querySelectorAll('[data-cm]').forEach(b => b.onclick = () => { const c = S.rcats.find(x => x.id === b.dataset.cm); actionSheet(c.name, [{ label: t('renamecat'), run: () => setTimeout(() => askText(t('catname'), t('catname'), c.name, n => { if (n.trim()) { c.name = n.trim(); save(); draw(); } }), 250) }, { label: t('delete'), danger: true, run: () => { S.rcats = S.rcats.filter(x => x.id !== c.id); Object.keys(S.rcatMap).forEach(k => { S.rcatMap[k] = S.rcatMap[k].filter(x => x !== c.id); }); if (RCAT === c.id) RCAT = null; save(); draw(); } }]); });
    sh.body.querySelector('[data-cn]').onclick = () => askText(t('newcat'), t('catname'), '', n => { if (n.trim()) { S.rcats.push({ id: 'c' + uid(), name: n.trim() }); save(); draw(); } });
  };
  draw();
}
function favPickerSheet() {
  const sh = openSheet(t('addfavs'), '', { tall: true, onClose: () => { RREDRAW && RREDRAW(); } });
  let q = '';
  const list = () => S.recipes.concat(RECIPES).filter(r => recMatch(r, q));
  const draw = () => {
    const host = sh.body.querySelector('#fpl'); host.innerHTML = list().map(recRow).join('') || `<p class="muted center">${t('none')}</p>`;
    host.querySelectorAll('[data-r]').forEach(el => el.onclick = e => { if (e.target.closest('[data-rstar]')) return; recipeSheet(S.recipes.concat(RECIPES).find(r => r.id === el.dataset.r)); });
    host.querySelectorAll('[data-rstar]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleFavRecipe(b.dataset.rstar); b.textContent = S.favRecipes.includes(b.dataset.rstar) ? '★' : '☆'; });
  };
  sh.body.innerHTML = `<p class="muted small">${t('favpickh')}</p><input type="search" id="fq" placeholder="${t('searchrec')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="margin-bottom:12px"><div class="card" id="fpl"></div>`;
  sh.body.querySelector('#fq').oninput = e => { q = e.target.value; draw(); };
  draw();
}
function bindRecList(root, o) {
  root.querySelectorAll('details[data-sec]').forEach(d => d.ontoggle = () => { RSEC[d.dataset.sec] = d.open; });
  root.querySelectorAll('[data-r]').forEach(el => el.onclick = e => { if (e.target.closest('[data-rstar]')) return; o.pick(S.recipes.concat(RECIPES).find(r => r.id === el.dataset.r)); });
  root.querySelectorAll('[data-rstar]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleFavRecipe(b.dataset.rstar); o.redraw(); });
  const nw = root.querySelector('[data-new]'); if (nw) nw.onclick = () => recipeEditor();
  const fa = root.querySelector('[data-favadd]'); if (fa) fa.onclick = favPickerSheet;
  const mo = root.querySelector('[data-rmore]'); if (mo) mo.onclick = () => { RLIM += 40; o.redraw(); };
}
function bindRecBody(root, o) {
  RREDRAW = o.redraw;
  root.querySelectorAll('[data-rsub]').forEach(b => b.onclick = () => { RSUB = b.dataset.rsub; RLIM = 40; o.redraw(); });
  const kt = root.querySelector('[data-rkt]'); if (kt) kt.onclick = () => { RKSHOW = !(RKSHOW || RK); if (!RKSHOW) RK = 0; o.redraw(); };
  const ft = root.querySelector('[data-rfavt]'); if (ft) ft.onclick = () => { RFAV = !RFAV; RLIM = 40; o.redraw(); };
  const cb = root.querySelector('[data-reccats]'); if (cb) cb.onclick = e => { if (e.target.closest('[data-rcclear]')) { RCAT = null; o.redraw(); return; } recCatsSheet(); };
  const rk = root.querySelector('#rk'); if (rk) rk.onchange = () => { RK = Math.max(0, Math.round(num(rk.value))) || 0; RLIM = 40; o.redraw(); };
  const rq = root.querySelector('#rq'); if (rq) rq.oninput = () => { RQ = rq.value; RLIM = 40; const lst = root.querySelector('#reclist'); lst.innerHTML = recListHTML(); bindRecList(lst, o); if (o.after) o.after(lst); };
  bindRecList(root, o);
}
function builtinRecipesSheet(onPick) {
  const sh = openSheet(t('builtin'), '', { tall: true, onClose: render });
  const draw = () => {
    sh.body.innerHTML = `<input type="search" id="bq" placeholder="${t('searchr')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="margin-bottom:12px"><div class="card" id="bl">${RECIPES.map(recRow).join('')}</div>`;
    const bq = sh.body.querySelector('#bq'); bq.oninput = () => { const v = norm(bq.value).trim(); sh.body.querySelectorAll('[data-r]').forEach(r => { r.style.display = !v || norm(r.textContent).includes(v) ? '' : 'none'; }); };
    sh.body.querySelectorAll('[data-r]').forEach(el => el.onclick = e => { if (e.target.closest('[data-rstar]')) return; { const r = RECIPES.find(x => x.id === el.dataset.r); if (onPick) { sh.close(); onPick(r); } else recipeSheet(r); } });
    sh.body.querySelectorAll('[data-rstar]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleFavRecipe(b.dataset.rstar); b.textContent = S.favRecipes.includes(b.dataset.rstar) ? '★' : '☆'; });
  };
  draw();
}
const recThumb = r => S.rphotos[r.id] ? `<div class="thumb" style="padding:0">${photoImg(S.rphotos[r.id], 40)}</div>` : '<div class="thumb">🍽️</div>';
function bindFood() {
  app.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { FOODTAB = b.dataset.ft; render(); });
  const host = app.querySelector('#ft');
  if (FOODTAB === 'history') {
    host.innerHTML = `<input type="search" id="hq" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('histph'))}" value="${esc(HQ)}"><div id="hl" style="margin-top:10px"></div>`;
    const paint = () => {
      const q = norm(HQ).trim(), words = q.split(/\s+/).filter(Boolean);
      const list = S.meals.filter(m => !words.length || words.every(w => norm(m.title + ' ' + (m.items || []).map(i => i.n).join(' ')).includes(w))).sort((a, b) => a.ts < b.ts ? 1 : -1).slice(0, 150);
      const byDay = {}; list.forEach(m => (byDay[m.day] = byDay[m.day] || []).push(m));
      host.querySelector('#hl').innerHTML = Object.keys(byDay).sort().reverse().map(d => `<h2 style="display:flex;justify-content:space-between;align-items:center"><span>${parseDay(d).toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span><button class="brand" data-hc="${d}" style="font-size:15px;font-weight:700;text-transform:none">⧉ ${t('copyto')}</button></h2><div class="card">${byDay[d].map(m => `<div class="row" data-hd="${d}" data-ht="${m.type}" style="cursor:pointer"><div class="grow">${esc(m.title)}<div class="muted small">${t(m.type)}</div></div><div class="muted">${r0(m.kcal)} kcal</div></div>`).join('')}</div>`).join('') || `<p class="muted center">${t('none')}</p>`;
      host.querySelectorAll('[data-hd]').forEach(r => r.onclick = () => mealDetail(r.dataset.hd, r.dataset.ht));
      host.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { const from = b.dataset.hc; actionSheet(t('copyto'), [{ label: t('todayd'), run: () => copyMeals(from, today()) }, { label: t('tomorrow'), run: () => copyMeals(from, addDays(today(), 1)) }, { label: t('otherday'), run: () => setTimeout(() => askText(t('otherday'), 'AAAA-MM-DD', today(), v => { if (/^\d{4}-\d{2}-\d{2}$/.test(v.trim())) copyMeals(from, v.trim()); }), 250) }]); });
    };
    host.querySelector('#hq').oninput = e => { HQ = e.target.value; paint(); }; paint();
  } else if (FOODTAB === 'foods') {
    picker = new Picker(host, { onPick: f => gramsSheet(f, { askMeal: true, onDone: (g, m) => mutate(null, () => addFoodMeal(f, g, m, today())) }) });
  } else {
    const swipeOwn = lst => makeSwipeDelete([...lst.querySelectorAll('[data-r]')].filter(el => S.recipes.some(x => x.id === el.dataset.r)), row => { askConfirm(t('delete') + '?', () => { const id = row.dataset.r; mutate(t('deleted'), () => { S.recipes = S.recipes.filter(x => x.id !== id); }); }); });
    host.innerHTML = `${recSegHTML(RSUB)}${recBodyHTML(RSUB)}`;
    bindRecBody(host, { redraw: render, pick: recipeSheet, after: swipeOwn }); swipeOwn(host);
  }
}
function recipeSheet(r) {
  const own = S.recipes.some(x => x.id === r.id), ph = S.rphotos[r.id];
  let n = 1, m = currentType();
  const rn0 = (S.rnotes || {})[r.id] || {};
  const sh = openSheet(r.name, `<div class="card"><div class="row" style="border:0"><div class="grow bold">👥 ${t('servingsn')}</div><div class="step"><button data-n="-1">−</button><b id="nn">1</b><button data-n="1">＋</button></div></div><div id="rbody"></div></div>
    ${ph ? `<div style="margin-bottom:10px">${photoImg(ph, 520).replace('width:520px;height:520px', 'width:100%;height:200px')}</div>` : ''}<div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn" id="rph">${ph ? t('rmphoto') : t('addphoto')}</button><button class="btn" id="rshare">${t('share')}</button><button class="btn" id="rfav">${(S.favRecipes || []).includes(r.id) ? '★ ' + t('favrecipe1') : '☆ ' + t('favrecipe0')}</button></div>
    ${S.rcats.length ? `<div class="lbl" style="margin-top:0">${t('cats')}</div><div class="chips">${S.rcats.map(c => `<button class="chip ${(S.rcatMap[r.id] || []).includes(c.id) ? 'on' : ''}" data-cat="${c.id}">${esc(c.name)}</button>`).join('')}</div>` : ''}
    <div class="card"><div class="row" style="border:0;justify-content:center;gap:4px">${[1, 2, 3, 4, 5].map(i => `<button data-rs="${i}" style="font-size:28px;padding:0 4px;color:${i <= (rn0.s || 0) ? 'var(--amber)' : 'var(--muted)'}">${i <= (rn0.s || 0) ? '★' : '☆'}</button>`).join('')}</div>
      <textarea id="rnote" rows="2" placeholder="${esc(t('rnote'))}" autocomplete="off" style="width:100%">${esc(rn0.n || '')}</textarea></div>
    <button class="btn" id="shopb" style="width:100%;margin-bottom:10px">${t('addshop')}</button>
    <div class="seg" id="mseg">${MEALS.map(x => `<button data-m="${x}">${t(x)}</button>`).join('')}</div>
    <button class="btn primary" id="ok">${t('addday')}</button>${own ? `<p></p><button class="btn danger" id="del" style="width:100%">${t('delete')}</button>` : ''}`);
  const paint = () => {
    sh.body.querySelector('#nn').textContent = n;
    sh.body.querySelector('#rbody').innerHTML = `<div class="stats"><div>${r0(recipeKcal(r))}<span>${t('perserv')}</span></div>${r.minutes ? `<div>${r.minutes}<span>${t('min')}</span></div>` : ''}</div>
      <h2 style="margin-left:0">${t('ingredients')}</h2>${r.items.map(i => { const f = foodById(i.f); return f ? `<div class="row small"><div class="grow">${esc(fname(f))}</div><div class="muted">${fmt1(i.g * n)} g</div></div>` : ''; }).join('')}
      ${r.steps && r.steps.length ? `<h2 style="margin-left:0">${t('steps')}</h2><ol class="small" style="padding-left:20px">${r.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}`;
  };
  paint();
  const upd = () => sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); upd();
  sh.body.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = Math.max(1, Math.min(20, n + +b.dataset.n)); paint(); });
  sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.onclick = () => { m = b.dataset.m; upd(); });
  sh.body.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => { const v = +b.dataset.rs; S.rnotes = S.rnotes || {}; const o = S.rnotes[r.id] = S.rnotes[r.id] || {}; o.s = o.s === v ? 0 : v; save(); sh.body.querySelectorAll('[data-rs]').forEach(x => { const on = +x.dataset.rs <= o.s; x.textContent = on ? '★' : '☆'; x.style.color = on ? 'var(--amber)' : 'var(--muted)'; }); });
  sh.body.querySelector('#rnote').onchange = e => { S.rnotes = S.rnotes || {}; const o = S.rnotes[r.id] = S.rnotes[r.id] || {}; o.n = e.target.value.trim(); save(); };
  sh.body.querySelector('#rshare').onclick = () => shareRecipe(r);
  sh.body.querySelector('#shopb').onclick = () => { r.items.forEach(i => addExtra(i.f, i.g * n)); save(); toast(t('saved')); };
  sh.body.querySelector('#ok').onclick = () => { sh.close(); mutate(null, () => addRecipeMeal(r, m, today())); };
  sh.body.querySelector('#rfav').onclick = e => { toggleFavRecipe(r.id); e.target.textContent = S.favRecipes.includes(r.id) ? '★ ' + t('favrecipe1') : '☆ ' + t('favrecipe0'); };
  sh.body.querySelector('#rph').onclick = () => { if (ph) { delete S.rphotos[r.id]; save(); sh.close(); render(); recipeSheet(r); } else pickPhoto(id => { S.rphotos[r.id] = id; save(); sh.close(); render(); recipeSheet(r); }); };
  sh.body.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { const l = S.rcatMap[r.id] = S.rcatMap[r.id] || []; const i = l.indexOf(b.dataset.cat); if (i >= 0) l.splice(i, 1); else l.push(b.dataset.cat); save(); b.classList.toggle('on'); render(); });
  if (own) sh.body.querySelector('#del').onclick = () => { sh.close(); mutate(null, () => { S.recipes = S.recipes.filter(x => x.id !== r.id); }); };
}
function shareRecipe(r) {
  const customs = {}; r.items.forEach(i => { const f = S.custom.find(x => x.id === i.f); if (f) customs[f.id] = f; });
  const o = { n: r.name, s: r.steps || [], i: r.items.map(i => [i.f, i.g]), c: customs };
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const url = location.origin + location.pathname + '#r=' + b64;
  if (navigator.share) navigator.share({ title: r.name, url }).catch(() => {}); else if (navigator.clipboard) { navigator.clipboard.writeText(url); toast(t('copied')); }
}
function importSharedRecipe() {
  const m = location.hash.match(/^#r=(.+)$/); if (!m) return;
  try {
    const o = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')))));
    history.replaceState(null, '', location.pathname);
    if (!o || !o.n || !Array.isArray(o.i)) return;
    askConfirm(t('addshared', o.n), () => { Object.values(o.c || {}).forEach(f => { if (!foodById(f.id)) S.custom.push(f); }); S.recipes.push({ id: 'r' + uid(), name: String(o.n).slice(0, 80), steps: (o.s || []).map(String), items: o.i.map(([f, g]) => ({ f, g: +g || 0 })).filter(i => foodById(i.f)) }); save(); render(); toast('✓ ' + t('saved')); });
  } catch (e) { history.replaceState(null, '', location.pathname); }
}
function recipeEditor() {
  const items = []; let photoId = null;
  const sh = openSheet(t('newrecipe'), '');
  const draw = () => {
    sh.body.innerHTML = `<div class="card"><input type="text" id="n" placeholder="${t('recipename')}" autocorrect="off" spellcheck="false" value="${esc(sh.name || '')}"><div style="display:flex;align-items:center;gap:10px;margin-top:10px">${photoId ? photoImg(photoId, 56) : ''}<button class="btn" id="eph">${photoId ? t('rmphoto') : t('addphoto')}</button></div></div>
      <div class="card">${items.map((i, ix) => `<div class="row small"><div class="grow">${esc(fname(foodById(i.f)))}</div><div class="muted">${i.g} g</div><button data-rm="${ix}" class="red">✕</button></div>`).join('')}
      <button class="row" style="width:100%" id="addi"><span class="thumb">＋</span><span class="grow">${t('addingr')}</span></button></div>
      <button class="btn primary" id="ok" ${items.length ? '' : 'disabled'}>${t('save')}</button>`;
    sh.body.querySelector('#eph').onclick = () => { sh.name = sh.body.querySelector('#n').value; if (photoId) { photoId = null; draw(); } else pickPhoto(id => { photoId = id; draw(); }); };
    sh.body.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { sh.name = sh.body.querySelector('#n').value; items.splice(+b.dataset.rm, 1); draw(); });
    sh.body.querySelector('#addi').onclick = () => {
      sh.name = sh.body.querySelector('#n').value;
      const ps = openSheet(t('foods'), '<div id="pk"></div>', { tall: true });
      new Picker(ps.body.querySelector('#pk'), { onPick: f => gramsSheet(f, { okLabel: 'addingr', onDone: g => { ps.close(); items.push({ f: f.id, g }); draw(); } }) });
    };
    sh.body.querySelector('#ok').onclick = () => {
      const n = sh.body.querySelector('#n').value.trim(); if (!n || !items.length) return;
      sh.close(); mutate(null, () => { const rid = 'r' + uid(); S.recipes.push({ id: rid, name: n, steps: [], items }); if (photoId) S.rphotos[rid] = photoId; });
    };
  };
  draw();
}


