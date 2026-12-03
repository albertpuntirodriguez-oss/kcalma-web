'use strict';
// ---------- Pregunta un text o un número (en comptes del quadre del navegador) ----------
function askConfirm(msg, yes, no) {
  let done = false;
  const sh = openSheet('', `<p style="font-size:17px;margin:8px 0 18px;text-align:center">${esc(msg)}</p><button class="btn primary" id="cy" style="width:100%">${t('yes')}</button><p></p><button class="btn" id="cn" style="width:100%;padding:14px">${t('cancel')}</button>`, { onClose: () => { if (!done && no) no(); } });
  sh.body.querySelector('#cy').onclick = () => { done = true; sh.close(); yes(); };
  sh.body.querySelector('#cn').onclick = () => sh.close();
}
function askText(title, ph, def, cb, numeric) {
  const sh = openSheet(title, `<div class="card"><input type="text" id="at" autocomplete="off" autocorrect="off" spellcheck="false" ${numeric ? 'inputmode="decimal"' : ''} placeholder="${esc(ph || '')}" value="${esc(def == null ? '' : def)}"></div><button class="btn primary" id="atok">${t('save')}</button>`);
  const inp = sh.body.querySelector('#at'), ok = () => { const v = inp.value.trim(); if (!v) return; sh.close(); cb(v); };
  sh.body.querySelector('#atok').onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); ok(); } };
  setTimeout(() => { try { inp.focus(); inp.select(); } catch (e) {} }, 60);
}

// ---------- Fulls (sheets) ----------
const sheetsEl = document.getElementById('sheets');
let sheetStack = [];
function openSheet(title, html, opts = {}) {
  const bg = document.createElement('div'); bg.className = 'sheetbg';
  const head = opts.full ? '' : `<div class="sheethead"><button class="btn" data-x>${t('close')}</button><div class="t">${esc(title)}</div><span style="width:78px"></span></div>`;
  bg.innerHTML = `<div class="sheet ${opts.tall ? 'tall' : ''} ${opts.full ? 'full' : ''}">${head}<div class="body">${html}</div></div>`;
  const api = { el: bg, body: bg.querySelector('.body'), close() { bg.remove(); sheetStack = sheetStack.filter(s => s !== api); if (opts.onClose) opts.onClose(); } };
  bg.addEventListener('click', e => { if (opts.full) return; if (e.target === bg || e.target.closest('[data-x]')) api.close(); });
  api.swipeBack = !opts.full;
  sheetsEl.appendChild(bg); sheetStack.push(api);
  return api;
}
// lliscar cap a l'esquerra sobre qualsevol pantalla oberta la tanca (tornar enrere)
(() => {
  let tx = 0, ty = 0, on = false, done = false;
  document.addEventListener('touchstart', e => { const top = sheetStack[sheetStack.length - 1]; done = false; on = !!(top && top.swipeBack && top.el.contains(e.target) && !e.target.closest('.swrap, .wkscroll, input, textarea, select, [data-grip]') && e.touches.length === 1); if (on) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true, capture: true });
  document.addEventListener('touchmove', e => { if (!on || done) return; const dx = e.touches[0].clientX - tx, dy = e.touches[0].clientY - ty; if (dx < -70 && Math.abs(dx) > Math.abs(dy) * 1.2) { done = true; const top = sheetStack[sheetStack.length - 1]; if (top && top.swipeBack) top.close(); } }, { passive: true, capture: true });
})();
function actionSheet(title, actions) {
  const sh = openSheet(title, `<div class="actions">${actions.map((a, i) => `<button class="btn ${a.danger ? 'danger' : ''}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div>`);
  sh.body.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { sh.close(); actions[+b.dataset.i].run(); } });
}
// tocar fora d'un camp tanca el teclat (sense botó flotant)
document.addEventListener('touchstart', e => { const ae = document.activeElement; if (ae && /INPUT|TEXTAREA/.test(ae.tagName) && !e.target.closest('input,textarea,button,label')) ae.blur(); }, { passive: true });

// ---------- Selector d'aliments ----------
const BC_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><rect x="3" y="4" width="2.4" height="16" rx="1"/><rect x="8" y="4" width="1.6" height="16" rx=".8"/><rect x="12" y="4" width="3" height="16" rx="1"/><rect x="18" y="4" width="1.6" height="16" rx=".8"/></svg>';
class Picker {
  constructor(el, opts) { this.el = el; this.o = opts; this.q = ''; this.cat = 'Tot'; this.macro = null; this.mount(); }
  mount() {
    this.el.innerHTML = `<div class="srow"><input type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('search'))}"><button class="bcbtn" data-ffav aria-label="${esc(t('favs'))}" style="font-size:24px">☆</button></div>
      <div class="chips" id="cats"></div><div id="res"></div>`;
    this.inp = this.el.querySelector('input[type=search]');
    const fb = this.el.querySelector('[data-ffav]'); if (fb) fb.onclick = () => { const on = this.cat !== 'Favorits'; this.cat = on ? 'Favorits' : 'Tot'; this.showCats = false; fb.classList.toggle('on', on); fb.textContent = on ? '★' : '☆'; this.lim = 40; this.results(); };
    this.inp.oninput = () => {
      this.q = this.inp.value; this.lim = 40;
      const code = this.q.replace(/\D/g, '');
      if (/^\d+$/.test(this.q.trim()) && code.length >= 8) { clearTimeout(this.bt); this.bt = setTimeout(() => this.barcode(code), 350); return; }
      this.results();
    };
    this.chips(); this.results();
  }
  chips() {
    this.el.querySelector('#cats').style.display = 'none'; return;   // les categories ja no es trien: es busquen escrivint-les
    const cats = ['Tot', 'Favorits'].concat(CATS);
    this.el.querySelector('#cats').innerHTML = cats.map(c => `<button class="chip ${this.cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(c === 'Tot' ? t('all') : c === 'Favorits' ? t('favs') : t('cat.' + c))}</button>`).join('');
    this.el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { this.cat = b.dataset.c; this.chips(); this.results(); });
  }
  async barcode(code) {
    const res = this.el.querySelector('#res'); res.innerHTML = `<p class="muted center">${t('searching')}</p>`;
    try { const loc = foodById('off-' + code); if (loc) { this.o.onPick(loc); return; } const f = await offProduct(code); if (this.inp.value.replace(/\D/g, '') !== code) return; if (f) this.o.onPick(keepFood(f)); else res.innerHTML = `<p class="muted center">${t('notfound')}</p>`; }
    catch (e) { res.innerHTML = `<p class="muted center">${t('offfail')}</p>`; }
  }
  async off(auto) {
    const box = this.el.querySelector('#off'); if (!box) return; const term = this.q.trim(); box.innerHTML = `<p class="muted center">${t('searching')}</p>`;
    try {
      const list = await offSearch(term); if (term !== this.q.trim()) return;
      box.innerHTML = list.length ? list.map((f, i) => `<div class="row" data-oi="${i}" style="cursor:pointer"><div class="thumb">🛒</div><div class="grow">${esc(f.name)}${f.brand ? `<div class="muted small">${esc(f.brand)}</div>` : ''}</div><div class="muted small">${r0(f.kcal)} kcal/100 g</div></div>`).join('') : `<p class="muted center">${t('none')}</p>`;
      box.querySelectorAll('[data-oi]').forEach(r => r.onclick = () => this.o.onPick(keepFood(list[+r.dataset.oi])));
    } catch (e) { box.innerHTML = `<p class="muted center">${t('offfail')}</p>`; }
  }
  row(f) {
    return `<div class="row" data-f="${esc(f.id)}" style="cursor:pointer"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}${S.favs.includes(f.id) ? ' <span class="amber">★</span>' : ''}${f.brand ? `<div class="muted small">${esc(f.brand)}</div>` : ''}</div><div class="muted small">${r0(f.kcal)} kcal/100 g</div><button class="muted" data-star="${esc(f.id)}" style="font-size:20px;padding:4px 6px">${S.favs.includes(f.id) ? '★' : '☆'}</button></div>`;
  }
  results() {
    const q = norm(this.q).trim(), words = q.split(/\s+/).filter(Boolean);
    let list, html = '';
    const base = allFoods();
    const shortcuts = !q && this.cat === 'Tot' && !this.macro && !this.showCats;
    if (this.showCats && !q) {   // llista de categories
      const res0 = this.el.querySelector('#res');
      res0.innerHTML = `<div class="card"><button class="row" style="width:100%" data-catback><span class="grow brand" style="text-align:left">‹ ${t('back2')}</span></button>${CATS.map(c => { const fs = base.filter(f => f.category === c); return fs.length ? `<button class="row" style="width:100%" data-catpick="${esc(c)}"><span class="thumb">${fs[0].emoji || '🍽️'}</span><span class="grow" style="text-align:left">${esc(t('cat.' + c))}<div class="muted small">${fs.length}</div></span><span class="muted">›</span></button>` : ''; }).join('')}</div>`;
      res0.querySelector('[data-catback]').onclick = () => { this.showCats = false; this.results(); };
      res0.querySelectorAll('[data-catpick]').forEach(b => b.onclick = () => { this.cat = b.dataset.catpick; this.showCats = false; this.lim = 40; this.results(); });
      return;
    }
    if (this.cat === 'Favorits') {
      list = S.favs.map(foodById).filter(Boolean).filter(f => words.every(w => hay(f).includes(w)));
      html += list.length ? `<div class="card">${list.map(f => this.row(f)).join('')}</div>` : `<p class="muted center">${t('nofav')}</p>`;
    } else {
      list = base.filter(f => (this.cat === 'Tot' || f.category === this.cat) && words.every(w => hay(f).includes(w)));
      if (!list.length && q.length >= 4 && this.cat === 'Tot') list = base.filter(f => fuzzyHay(words, hay(f)));
      // si la cerca és el nom d'una categoria, surt tota la categoria
      if (q.length >= 3 && this.cat === 'Tot') {
        const cats = CATS.filter(c => [c, t('cat.' + c)].some(x => norm(x).includes(q)));
        const extra = base.filter(f => cats.includes(f.category) && !list.includes(f));
        list = extra.concat(list);
      }
      if (shortcuts) {   // només els favorits (la resta es troba cercant o per categories)
        const codes = S.custom.filter(f => String(f.id).startsWith('off-'));
        if (codes.length) html += `<details class="fold" data-codes ${Picker.codesOpen ? 'open' : ''}><summary>${t('codes')} · ${codes.length}</summary><div class="card">${codes.map(f => this.row(f)).join('')}</div></details>`;
      } else {
        this.lim = this.lim || 40; html += `<div class="card">${list.length ? list.slice(0, this.lim).map(f => this.row(f)).join('') : `<p class="muted center">${t('none')}</p>`}${list.length > this.lim ? `<button class="row" style="width:100%" data-more><span class="grow brand center">${t('showmore')} (${list.length - this.lim})</span></button>` : ''}</div>`;
      }
      if (!q && this.cat !== 'Tot' && this.cat !== 'Favorits') html = `<div class="card"><button class="row" style="width:100%" data-catall><span class="grow brand" style="text-align:left">‹ ${t('cats')} · ${esc(t('cat.' + this.cat))}</span></button></div>` + html;
      if (shortcuts) html = `<div class="card"><button class="row" style="width:100%" data-custom><span class="thumb">＋</span><span class="grow">${t('custom')}</span></button><button class="row" style="width:100%" data-cats><span class="thumb">📁</span><span class="grow">${t('cats')}</span><span class="muted">›</span></button></div>` + html;
    }
    if (q.length >= 3 && this.cat === 'Tot' && !this.o.noOff) html += `<h2>${t('offsec')}</h2><div id="off" class="card"><button class="row" style="width:100%;border:0" id="offb"><span class="thumb">🔍</span><span class="grow">${t('offsearch', esc(this.q.trim()))}</span></button></div>`;
    const res = this.el.querySelector('#res'); res.innerHTML = html;
    const offb = res.querySelector('#offb'); if (offb) { offb.onclick = () => this.off(); clearTimeout(this.offT); this.offT = setTimeout(() => { if (this.q.trim() === this.q.trim() && navigator.onLine) this.off(true); }, 1100); }
    res.querySelectorAll('[data-f]').forEach(r => r.onclick = e => { if (e.target.closest('[data-star]')) return; this.o.onPick(foodById(r.dataset.f)); });
    res.querySelectorAll('[data-star]').forEach(b => b.onclick = e => { e.stopPropagation(); const id = b.dataset.star, i = S.favs.indexOf(id); if (i >= 0) S.favs.splice(i, 1); else S.favs.push(id); save(); this.results(); });
    const dc = res.querySelector('[data-codes]'); if (dc) dc.ontoggle = () => { Picker.codesOpen = dc.open; };
    const mo = res.querySelector('[data-more]'); if (mo) mo.onclick = () => { this.lim += 60; this.results(); };
    const cb = res.querySelector('[data-catall]'); if (cb) cb.onclick = () => { this.cat = 'Tot'; this.showCats = true; this.results(); };
    const idb = res.querySelector('[data-impdiet]'); if (idb) idb.onclick = importDietSheet;
    const cs = res.querySelector('[data-cats]'); if (cs) cs.onclick = () => { this.showCats = true; this.results(); };
    const c = res.querySelector('[data-custom]'); if (c) c.onclick = () => customFoodSheet(f => this.o.onPick(f));
  }
}

const offFood = p => {
  const n = p.nutriments || {}, kcal = num(n['energy-kcal_100g'] ?? n['energy-kcal']);
  const name = p.product_name_ca || p.product_name_es || p.product_name || ''; if (!name || !(kcal >= 0) || n['energy-kcal_100g'] === undefined) return null;
  const brand = (p.brands || '').split(',')[0].trim();
  return { id: 'off-' + (p.code || uid()), name, nameCA: name, nameEN: name, brand, kcal, protein: num(n.proteins_100g), carbs: num(n.carbohydrates_100g), fat: num(n.fat_100g), emoji: '🛒', category: 'Altres' };
};
async function offSearch(term) {
  const r = await fetch('https://world.openfoodfacts.org/cgi/search.pl?search_terms=' + encodeURIComponent(term) + '&search_simple=1&action=process&json=1&page_size=20&fields=code,product_name,product_name_es,product_name_ca,brands,nutriments');
  if (!r.ok) throw new Error('http ' + r.status); const j = await r.json(); return (j.products || []).map(offFood).filter(Boolean);
}
async function offProduct(code) {
  const r = await fetch('https://world.openfoodfacts.org/api/v2/product/' + code.replace(/\D/g, '') + '.json?fields=code,product_name,product_name_es,product_name_ca,brands,nutriments');
  if (!r.ok) throw new Error('http ' + r.status); const j = await r.json(); return j.product ? offFood(j.product) : null;
}
function keepFood(f) { if (!foodById(f.id)) { S.custom.push(f); save(); } return f; }
function loadScript(src) { return new Promise((res, rej) => { const e = document.createElement('script'); e.src = src; e.onload = res; e.onerror = rej; document.head.appendChild(e); }); }
function scanSheet(onFood) {
  const sh = openSheet(t('scan'), `<p class="muted small">${t('barcodehint')}</p><div class="field"><input type="text" id="man" inputmode="numeric" autocomplete="off" placeholder="${t('barcodeph')}"><button class="btn" id="manok">${t('lookup')}</button></div><p id="sm" class="muted small center"></p>`, {});
  const msg = x => { const el = sh.body.querySelector('#sm'); if (el) el.textContent = x; };
  const go = async () => {
    const code = sh.body.querySelector('#man').value.replace(/\D/g, ''); if (code.length < 8) { msg(t('barcodeph')); return; }
    msg(t('searching'));
    try { const f = await offProduct(code); if (f) { sh.close(); onFood(keepFood(f)); } else msg(t('notfound')); } catch (e) { msg(t('offfail')); }
  };
  sh.body.querySelector('#manok').onclick = go; sh.body.querySelector('#man').onkeydown = e => { if (e.key === 'Enter') go(); };
  setTimeout(() => sh.body.querySelector('#man').focus(), 150);
}
function customFoodSheet(done) {
  const sh = openSheet(t('custom'), `<div class="card"><input type="text" id="n" placeholder="${t('name')}" autocorrect="off" spellcheck="false">
    <p class="muted small">${t('per100')}</p>
    <div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="k" placeholder="kcal"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="p" placeholder="${t('protein')}"></div>
    <div class="field" style="margin-top:8px"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="c" placeholder="${t('carbs')}"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="f" placeholder="${t('fat')}"></div></div>
    <button class="btn primary" id="ok">${t('save')}</button>`);
  sh.body.querySelector('#ok').onclick = () => {
    const n = sh.body.querySelector('#n').value.trim(), k = num(sh.body.querySelector('#k').value);
    if (!n || k <= 0) return;
    const f = { id: 'c-' + uid(), name: n, nameCA: n, nameEN: n, kcal: k, protein: num(sh.body.querySelector('#p').value), carbs: num(sh.body.querySelector('#c').value), fat: num(sh.body.querySelector('#f').value), emoji: '🍽️', category: 'Altres' };
    S.custom.push(f); save(); sh.close(); done(f);
  };
}

// grams + àpat
function gramsSheet(f, o) {
  const sv = SERV[f.id];
  const sh = openSheet(fname(f), `
    <div class="row" style="border:0"><div class="thumb" style="width:56px;height:56px;font-size:32px">${f.emoji || '🍽️'}</div><div class="grow bold">${esc(fname(f))}</div><button id="fav" style="font-size:28px" class="amber">${S.favs.includes(f.id) ? '★' : '☆'}</button></div>
    <div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="g" value="${o.defaultG || (sv ? sv[3] : 100)}"><span>g</span></div>
    <div class="grams">${[50, 100, 150, 200].map(g => `<button class="chip" data-g="${g}">${g}</button>`).join('')}</div>
    ${sv ? `<div class="row" style="border:0;padding:4px 0"><div class="grow"><b>${t('units')}</b><div class="muted small">${t('eq', esc(sv[LI[S.lang]]), sv[3])}</div></div><div class="step"><button data-u="-1">−</button><input type="text" id="un" inputmode="decimal" autocomplete="off" value="1" style="width:56px;text-align:center;font-weight:700"><button data-u="1">＋</button></div></div>` : ''}
    <div class="stats" id="st"></div>
    <p class="muted small">${t('perhundred', r0(f.kcal), fmt1(f.protein), fmt1(f.carbs), fmt1(f.fat))}</p>
    ${o.askMeal ? `<div class="seg" id="mseg">${MEALS.map(m => `<button data-m="${m}">${t(m)}</button>`).join('')}</div>` : ''}
    <button class="btn primary" id="ok">${t(o.okLabel || 'addday')}</button>`);
  let meal = o.meal || currentType();
  const g = sh.body.querySelector('#g');
  const upd = () => {
    const x = num(g.value);
    sh.body.querySelector('#st').innerHTML = `<div>${r0(f.kcal * x / 100)}<span>kcal</span></div><div>${fmt1(f.protein * x / 100)} g<span>${t('protein')}</span></div><div>${fmt1(f.carbs * x / 100)} g<span>${t('carbs')}</span></div><div>${fmt1(f.fat * x / 100)} g<span>${t('fat')}</span></div>`;
    sh.body.querySelector('#ok').disabled = x <= 0;
    const un = sh.body.querySelector('#un'); if (un && sv && document.activeElement !== un) un.value = fmt1(x / sv[3]);
  };
  const segUpd = () => sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === meal));
  g.oninput = upd; upd(); segUpd();
  sh.body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { g.value = b.dataset.g; upd(); });
  const unI = sh.body.querySelector('#un'); if (unI) unI.oninput = () => { const u = num(unI.value); if (u > 0) { g.value = String(Math.round(sv[3] * u * 10) / 10); upd(); } };
  sh.body.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const u = Math.max(.5, Math.round(num(g.value) / sv[3] * 2) / 2 + +b.dataset.u); g.value = String(Math.round(sv[3] * u * 10) / 10); upd(); });
  sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.onclick = () => { meal = b.dataset.m; segUpd(); });
  sh.body.querySelector('#fav').onclick = e => { S.favs = S.favs.includes(f.id) ? S.favs.filter(x => x !== f.id) : S.favs.concat(f.id); save(); e.target.textContent = S.favs.includes(f.id) ? '★' : '☆'; };
  sh.body.querySelector('#ok').onclick = () => { const x = num(g.value); if (x > 0) { sh.close(); o.onDone(x, meal); } };
}

// afegir un aliment a un àpat d'un dia
function lastMealDay(type, before) { const ds = S.meals.filter(m => m.type === type && m.day < before).map(m => m.day).sort(); return ds.length ? ds[ds.length - 1] : null; }
function addFoodFlow(day, meal, plan) {
  const sh = openSheet(t('foods'), '<div id="rep"></div><div id="pk"></div>', { tall: true });
  if (meal && !plan) {
    const yd = addDays(day, -1), chips = [];
    if (mealsOn(yd).some(x => x.type === meal)) chips.push(['↺ ' + t('copymeal'), () => { sh.close(); copyMeals(yd, day, meal); }]);
    const ld = lastMealDay(meal, day); if (ld && ld !== yd) chips.push(['↺ ' + t('copylast'), () => { sh.close(); copyMeals(ld, day, meal); }]);
    chips.push(['🍳 ' + t('addrecipe'), () => { sh.close(); setTimeout(() => addRecipeFlow(day, meal), 200); }], ['⚡ ' + t('quick'), () => { sh.close(); setTimeout(() => quickFlow(day, meal), 200); }]);
    if (S.favMeals.length) chips.push(['⭐ ' + t('favmeals'), () => { sh.close(); setTimeout(() => favMealsSheet(day, meal), 200); }]);
    const rp = sh.body.querySelector('#rep'); rp.className = 'chips'; rp.innerHTML = chips.map((c, i) => `<button class="chip" data-ch="${i}">${esc(c[0])}</button>`).join('');
    rp.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => chips[+b.dataset.ch][1]());
  }
  new Picker(sh.body.querySelector('#pk'), { onPick: f => gramsSheet(f, { askMeal: true, meal, onDone: (g, m) => { sh.close(); mutate(null, () => { if (plan) planEntry(buildFood(f, g, m, day)); else addFoodMeal(f, g, m, day); }); } }) });
}
function addRecipeFlow(day, meal, plan) {
  const sh = openSheet(t('recipes'), '', { tall: true });
  const all = () => S.recipes.concat(RECIPES);
  const add = (r, m) => { sh.close(); mutate(null, () => { if (plan) planEntry(buildRecipe(r, m, day)); else addRecipeMeal(r, m, day); }); };
  const choose = r => meal ? add(r, meal) : actionSheet(r.name, MEALS.map(m => ({ label: t(m), run: () => add(r, m) })));
  const draw = () => {
    const top = sh.body.scrollTop;
    sh.body.innerHTML = recSegHTML(RSUB) + recBodyHTML(RSUB);
    bindRecBody(sh.body, { redraw: draw, pick: choose });
    sh.body.scrollTop = top;
  };
  sh.refresh = draw; draw();
}
function quickFlow(day, meal, editing) {
  const e = editing;
  const sh = openSheet(t('quick'), `<p class="muted small">${t('quickhint')}</p>
    <div class="card"><div class="lbl" style="margin-top:0">${t('descr')}</div><input type="text" id="d" placeholder="${t('descr')}" value="${esc(e ? e.title : '')}" autocorrect="off" spellcheck="false"></div>
    <div class="card"><div class="lbl" style="margin-top:0">kcal</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="k" placeholder="kcal" value="${e ? r0(e.kcal) : ''}"></div>
    <p class="muted small" style="margin:6px 4px">${t('macrosopt')}</p>
    <div style="display:flex;gap:8px;margin-bottom:12px">${[['p', 'protein', e && e.protein], ['c', 'carbs', e && e.carbs], ['f', 'fat', e && e.fat]].map(([id, k, v]) => `<div class="card" style="flex:1;margin:0;padding:10px"><div class="lbl" style="margin:0 0 6px;font-size:12px">${t(k)} (g)</div><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="${id}" placeholder="0" value="${v ? r0(v) : ''}" style="padding:10px 8px;text-align:center"></div>`).join('')}</div>
    <div class="card"><div class="lbl" style="margin-top:0">${t('meal')}</div><div class="seg" id="mseg">${MEALS.map(m => `<button data-m="${m}">${t(m)}</button>`).join('')}</div></div>
    <button class="btn primary" id="ok">${t('save')}</button>`);
  let m = meal || (e && e.type) || currentType();
  const upd = () => sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m)); upd();
  sh.body.querySelectorAll('#mseg [data-m]').forEach(b => b.onclick = () => { m = b.dataset.m; upd(); });
  sh.body.querySelector('#ok').onclick = () => {
    const k = num(sh.body.querySelector('#k').value); if (k <= 0) return;
    const entry = { day, type: m, title: sh.body.querySelector('#d').value.trim() || t('quick'), kcal: k, protein: num(sh.body.querySelector('#p').value), carbs: num(sh.body.querySelector('#c').value), fat: num(sh.body.querySelector('#f').value), items: [], recipe: false };
    sh.close();
    mutate(null, () => { if (e) { Object.assign(S.meals.find(x => x.id === e.id), entry); } else { if (day !== today()) entry.ts = parseDay(day).getTime() + 12 * 3600e3; addMealEntry(entry); } });
  };
}
function recipeKcal(r) { return r.items.reduce((a, i) => { const f = foodById(i.f); return a + (f ? f.kcal * i.g / 100 : 0); }, 0); }

function copyMeals(from, to, type) {
  const list = mealsOn(from).filter(m => !type || m.type === type); if (!list.length) return;
  mutate(t('copied'), () => list.forEach(m => { const c = JSON.parse(JSON.stringify(m)); c.id = uid(); c.day = to; c.ts = to === today() ? Date.now() : parseDay(to).getTime() + 12 * 3600e3; S.meals.push(c); }));
}

// detall d'un àpat d'un dia
function unitText(i) {
  const sv = SERV[i.fid]; if (!sv) return '';
  const n = i.g / sv[3];
  return `${fmt1(n)} × ${sv[LI[S.lang]]} · `;
}
function mealDetail(day, type) {
  const sh = openSheet(t(type), '', {});
  const draw = () => {
    const list = mealsOn(day).filter(m => m.type === type);
    if (!list.length) { sh.close(); return; }
    sh.body.innerHTML = `<button class="btn" id="savehab" style="width:100%;margin-bottom:10px">${t('savemealhab')}</button>` + list.map(m => `<div class="card"><div class="row" style="border:0">${m.photo ? photoImg(m.photo, 56) : ''}<div class="grow"><div class="bold">${esc(m.title)}</div><div class="muted small">P ${r0(m.protein)} · ${t('carbs')} ${r0(m.carbs)} · ${t('fat')} ${r0(m.fat)} g</div></div><div class="bold">${r0(m.kcal)} kcal</div></div>
      ${(m.items || []).map(i => `<div class="row small" data-ig="${m.id}|${i.id}" style="cursor:pointer"><div class="grow">${esc(i.n)}</div><div class="muted">${unitText(i)}${r0(i.g)} g · ${r0(i.k * i.g / 100)} kcal</div></div>`).join('')}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        ${!m.recipe && m.items && m.items.length === 1 ? `<button class="btn" data-a="g" data-id="${m.id}">${t('editgrams')}</button>` : ''}
        ${!m.items || !m.items.length ? `<button class="btn" data-a="q" data-id="${m.id}">✎</button>` : ''}
        ${m.items && m.items.length ? `<button class="btn" data-a="r" data-id="${m.id}">${t('saverecipe')}</button>` : ''}
        <button class="btn" data-a="p" data-id="${m.id}">${m.photo ? t('rmphoto') : t('addphoto')}</button>
        <button class="btn" data-a="m" data-id="${m.id}">${t('moveto')}</button>
        <button class="btn danger" data-a="d" data-id="${m.id}">${t('delete')}</button></div></div>`).join('');
    sh.body.querySelectorAll('[data-ig]').forEach(r => r.onclick = () => { const [mid, iid] = r.dataset.ig.split('|'), m = S.meals.find(x => x.id === mid), it = m && m.items.find(x => x.id === iid); if (!it) return;
      askText(t('editgramsi') + ' — ' + it.n, t('grams'), r0(it.g), g => { if (num(g) > 0) { mutate(null, () => { it.g = num(g); const title = m.title, rec = m.recipe, ph = m.photo; Object.assign(m, fromItems(m.items, {})); m.title = title; m.recipe = rec; if (ph) m.photo = ph; if (m.items.length === 1) m.grams = it.g; }); draw(); } }, true); });
    sh.body.querySelector('#savehab').onclick = () => askText(t('favname'), t('favname'), t(type), n => { S.favMeals.push({ id: 'fm' + uid(), name: n.trim(), type, items: list.flatMap(m => (m.items || []).map(i => Object.assign({}, i, { id: uid() }))) }); save(); toast(t('saved')); });
    sh.body.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const m = S.meals.find(x => x.id === b.dataset.id), a = b.dataset.a;
      if (a === 'd') { mutate(t('deleted'), () => { S.meals = S.meals.filter(x => x.id !== m.id); }); draw(); }
      if (a === 'm') actionSheet(t('moveto'), MEALS.filter(x => x !== type).map(x => ({ label: t(x), run: () => { mutate(null, () => { m.type = x; }); draw(); } })));
      if (a === 'g') { const f = m.items[0]; askText(t('editgrams'), t('grams'), r0(f.g), g => { if (num(g) > 0) { mutate(null, () => { f.g = num(g); Object.assign(m, fromItems(m.items, {})); m.grams = f.g; }); draw(); } }, true); }
      if (a === 'p') { if (m.photo) { mutate(null, () => { m.photo = null; }); } else pickPhoto(id => { mutate(null, () => { m.photo = id; }); }); }
      if (a === 'q') { quickFlow(day, type, m); }
      if (a === 'r') { askText(t('recipename'), t('recipename'), m.title, n => { mutate(null, () => { const rid = 'r' + uid(); S.recipes.push({ id: rid, name: n.trim(), steps: [], items: m.items.map(i => ({ f: i.fid, g: i.g })).filter(i => i.f && foodById(i.f)) }); if (m.photo) S.rphotos[rid] = m.photo; }); toast(t('savedrecipe')); }); }
    });
  };
  sh.refresh = draw; draw();
}

