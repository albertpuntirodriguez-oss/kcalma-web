'use strict';
// --- Compra ---
let SUB = null;
const HOME = [
  ['🧴', 'Detergent', 'Detergent', 'Detergente'], ['🧺', 'Suavitzant', 'Fabric softener', 'Suavizante'], ['🍽️', 'Rentaplats', 'Dishwasher tablets', 'Pastillas lavavajillas'], ['🧼', 'Sabó de plats', 'Dish soap', 'Jabón de platos'],
  ['🧽', 'Esponges', 'Sponges', 'Estropajos'], ['🧹', 'Fregasols', 'Floor cleaner', 'Fregasuelos'], ['🪟', 'Netejavidres', 'Glass cleaner', 'Limpiacristales'], ['🧪', 'Lleixiu', 'Bleach', 'Lejía'],
  ['🗑️', 'Bosses d’escombraries', 'Trash bags', 'Bolsas de basura'], ['🧻', 'Paper de vàter', 'Toilet paper', 'Papel higiénico'], ['🧻', 'Paper de cuina', 'Kitchen roll', 'Papel de cocina'], ['🤧', 'Mocadors', 'Tissues', 'Pañuelos'],
  ['🍽️', 'Tovallons', 'Napkins', 'Servilletas'], ['🚿', 'Gel de dutxa', 'Shower gel', 'Gel de ducha'], ['🧴', 'Xampú', 'Shampoo', 'Champú'], ['🧴', 'Condicionador', 'Conditioner', 'Acondicionador'],
  ['🧼', 'Sabó de mans', 'Hand soap', 'Jabón de manos'], ['🪥', 'Pasta de dents', 'Toothpaste', 'Pasta de dientes'], ['🪥', 'Raspall de dents', 'Toothbrush', 'Cepillo de dientes'], ['🧴', 'Desodorant', 'Deodorant', 'Desodorante'],
  ['🪒', 'Fulles d’afaitar', 'Razors', 'Cuchillas de afeitar'], ['🧴', 'Crema hidratant', 'Moisturizer', 'Crema hidratante'], ['☀️', 'Protector solar', 'Sunscreen', 'Protector solar'], ['🩹', 'Tiretes', 'Plasters', 'Tiritas'],
  ['☁️', 'Cotó', 'Cotton', 'Algodón'], ['🧷', 'Bastonets', 'Cotton buds', 'Bastoncillos'], ['🩸', 'Compreses', 'Pads', 'Compresas'], ['🧻', 'Tovalloletes', 'Wipes', 'Toallitas'],
  ['🔋', 'Piles', 'Batteries', 'Pilas'], ['💡', 'Bombetes', 'Light bulbs', 'Bombillas'], ['🥡', 'Paper d’alumini', 'Aluminium foil', 'Papel de aluminio'], ['🫙', 'Film transparent', 'Cling film', 'Film transparente'],
  ['🧊', 'Bosses de congelar', 'Freezer bags', 'Bolsas de congelar'], ['📄', 'Paper de forn', 'Baking paper', 'Papel de horno'], ['🕯️', 'Espelmes', 'Candles', 'Velas'], ['🐾', 'Menjar de mascota', 'Pet food', 'Comida de mascota']
];
const homeName = h => h[1 + LI[S.lang]];
function homeSheet() {
  const sh = openSheet(t('homeitems'), `<div class="field"><input type="text" id="hn" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${t('homeown')}"><button class="btn" id="hok">＋</button></div>
    <div class="chips" id="hc"></div>`, { onClose: render });
  const draw = () => {
    sh.body.querySelector('#hc').innerHTML = HOME.map((h, i) => `<button class="chip ${S.shopOther.some(o => o.n === homeName(h)) ? 'on' : ''}" data-h="${i}">${h[0]} ${esc(homeName(h))}</button>`).join('');
    sh.body.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const h = HOME[+b.dataset.h], n = homeName(h), k = S.shopOther.findIndex(o => o.n === n); if (k >= 0) S.shopOther.splice(k, 1); else S.shopOther.push({ n, e: h[0], q: 1 }); save(); draw(); });
  };
  const add = () => { const inp = sh.body.querySelector('#hn'), n = inp.value.trim(); if (!n) return; if (!S.shopOther.some(o => o.n === n)) S.shopOther.push({ n, e: '🛒', q: 1 }); inp.value = ''; save(); draw(); };
  sh.body.querySelector('#hok').onclick = add; sh.body.querySelector('#hn').onkeydown = e => { if (e.key === 'Enter') add(); };
  draw();
}

function viewShop() {
  const back = `<div class="monthnav" style="justify-content:flex-start;margin-top:0"><button data-sub="">‹ ${t('back')}</button></div>`;
  if (SUB === 'list') {
    const lines = shopLines(), groups = {};
    lines.forEach(l => { const c = foodById(l.f).category || 'Altres'; (groups[c] = groups[c] || []).push(l); });
    const order = ['Verdures', 'Fruita', 'Carn', 'Peix', 'Embotits', 'Ous i làctics', 'Cereals i tubercles', 'Llegums', 'Fruits secs i olis', 'Altres'];
    const keys = Object.keys(groups).sort((x, y) => (order.indexOf(x) < 0 ? 99 : order.indexOf(x)) - (order.indexOf(y) < 0 ? 99 : order.indexOf(y)));
    return back + `<h1>${t('shoptitle')}</h1><div class="card"><button class="row" style="width:100%" data-addextra><span class="thumb">＋</span><span class="grow">${t('shopadd')}</span></button><button class="row" style="width:100%" data-addhome><span class="thumb">🧴</span><span class="grow">${t('homeitems')}</span></button></div>
      ${keys.map(c => `<h2>${t('cat.' + c)}</h2><div class="card">${groups[c].map(l => { const f = foodById(l.f); return `<div class="row" data-li="${esc(l.f)}"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}</div><div class="muted">${r0(l.g)} g</div><button class="brand" data-have="${esc(l.f)}" style="font-size:26px;padding:0 6px">✓</button></div>`; }).join('')}</div>`).join('')}
      ${S.shopOther.length ? `<h2>${t('homeitems')}</h2><div class="card">${S.shopOther.map((o, i) => `<div class="row" data-hi="${i}"><div class="thumb">${o.e}</div><div class="grow">${esc(o.n)}</div><div class="step"><button data-hq="${i}" data-d="-1">−</button><b>${o.q || 1}</b><button data-hq="${i}" data-d="1">＋</button></div><button class="brand" data-hdone="${i}" style="font-size:26px;padding:0 6px">✓</button></div>`).join('')}</div>` : ''}
      ${!lines.length && !S.shopOther.length ? `<div class="card center" style="padding:28px 16px"><div style="font-size:42px">🛒</div></div>` : ''}
      ${lines.length || S.shopOther.length ? `<button class="btn" id="shareList" style="width:100%;margin-top:6px">${t('share')}</button>` : ''}
      ${S.hiddenShop.length ? `<button class="btn" id="showh" style="width:100%;margin-top:8px">${t('showhidden')}</button>` : ''}`;
  }
  if (SUB === 'days') return back + `<h1>${t('shopdays')}</h1>` + lastWeekHTML();
  if (SUB === 'pantry') {
    const exp = e => { if (!e) return ''; const dd = Math.round((parseDay(e) - parseDay(today())) / 864e5); return `<div class="small ${dd < 0 ? 'red' : dd <= 3 ? 'amber' : 'muted'}">${parseDay(e).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}</div>`; };
    return back + `<h1>${t('pantry')}</h1><div class="card"><button class="row" style="width:100%" data-addpantry><span class="thumb">＋</span><span class="grow">${t('shopadd')}</span></button>
      ${S.pantry.map(p => { const f = foodById(p.f); return f ? `<div class="row" data-pi="${esc(p.f)}" style="cursor:pointer"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow">${esc(fname(f))}${exp(p.exp)}</div><div class="muted">${r0(p.g)} g</div><button class="amber" data-pfav="${esc(p.f)}" style="font-size:24px;padding:0 6px">${S.favs.includes(p.f) ? '★' : '☆'}</button></div>` : ''; }).join('')}</div>
      ${S.pantry.length ? `<button class="btn danger" data-pclear style="width:100%;margin-top:14px">${t('pantryclear')}</button>` : `<p class="muted center">${t('pantryempty')}</p>`}`;
  }
  if (SUB === 'cook') {
    const list = recipesFromPantry();
    return back + `<h1>${t('cook')}</h1>${list.length ? list.map((x, ix) => `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(x.r.name)}</b><span class="small bold ${x.missing.length ? 'muted' : 'brand'}" style="white-space:nowrap">${x.have}/${x.total} ${t('ingr')}</span></div><div class="muted small" style="margin-top:2px">${r0(recipeKcal(x.r))} kcal</div>
      ${x.missing.length ? `<p class="muted small">${t('missing')}: ${x.missing.map(m => `${esc(fname(foodById(m.f)))} ${r0(m.g)} g`).join(', ')}</p><button class="bold small brand" data-miss="${ix}">${t('addmissing')}</button>` : `<p class="brand small bold" style="margin:6px 0 0">${t('canmake')}</p>`}</div>`).join('') : `<p class="muted center">${t('cookempty')}</p>`}`;
  }
  return `<h1>${t('shop')}</h1><div class="card">
    <button class="row" style="width:100%" data-addany><span class="thumb">＋</span><span class="grow">${t('shopadd')}</span></button>
    <button class="row" style="width:100%" data-sub="list"><span class="thumb">${ICONS.shop.replace('<svg', '<svg style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8"')}</span><span class="grow">${t('shoptitle')}</span><span class="muted">${shopLines().length} ›</span></button>
    <button class="row" style="width:100%" data-sub="days"><span class="thumb">📅</span><span class="grow">${t('shopdays')}</span><span class="muted">${(S.shopDays || []).map(i => SHORTD[i]).join(' ')} ›</span></button>
    <button class="row" style="width:100%" data-sub="pantry"><span class="thumb">🧊</span><span class="grow">${t('pantry')}</span><span class="muted">${S.pantry.length} ›</span></button>
    <button class="row" style="width:100%" data-sub="cook"><span class="thumb">🍳</span><span class="grow">${t('cook')}</span><span class="muted">›</span></button></div>`;
}
function pickShopFood(dest) {
  const sh = openSheet(t('foods'), '<div id="pk"></div>', { tall: true });
  new Picker(sh.body.querySelector('#pk'), { onPick: f => gramsSheet(f, { okLabel: 'save', defaultG: 100, onDone: g => {
    const put = d => { if (d === 'list') addExtra(f.id, g); else setPantry(f.id, pantryG(f.id) + g); save(); render(); toast('✓ ' + fname(f)); };
    if (dest) put(dest); else { sh.close(); actionSheet(t('shopwhere'), [{ label: t('tolist'), run: () => put('list') }, { label: t('topantry'), run: () => put('pantry') }]); }
  } }) });
}
function bindShop() {
  app.querySelectorAll('[data-sday]').forEach(b => b.onclick = () => { const i = +b.dataset.sday, ds = (S.shopDays || []).slice(); if (ds.includes(i)) ds.splice(ds.indexOf(i), 1); else if (ds.length >= 3) { toast(t('shopmax')); return; } else ds.push(i); S.shopDays = ds.sort((a, c) => a - c); save(); render(); });
  const lwb = app.querySelector('[data-lwadd]'); if (lwb) lwb.onclick = () => { const nd = nextShopDay(today()); lastWeekNeed(nd).miss.forEach(x => { const e = S.extras.find(y => y.f === x.f); if (e) e.g = Math.max(e.g, x.g); else S.extras.push({ f: x.f, g: x.g }); }); save(); toast('✓ ' + t('saved')); render(); };
  app.querySelectorAll('[data-sub]').forEach(b => b.onclick = () => { SUB = b.dataset.sub || null; render(); window.scrollTo(0, 0); });
  const q = s => app.querySelector(s);
  if (q('[data-addany]')) q('[data-addany]').onclick = () => pickShopFood(null);
  if (q('[data-addextra]')) q('[data-addextra]').onclick = () => pickShopFood('list');
  if (q('[data-addhome]')) q('[data-addhome]').onclick = homeSheet;
  app.querySelectorAll('[data-hq]').forEach(b => b.onclick = () => { const o = S.shopOther[+b.dataset.hq]; o.q = Math.max(1, Math.min(99, (o.q || 1) + +b.dataset.d)); save(); render(); });
  makeSwipeDelete([...app.querySelectorAll('[data-li]')], row => { const id = row.dataset.li; S.extras = S.extras.filter(e => e.f !== id); S.hiddenShop.push(id); save(); render(); });
  makeSwipeDelete([...app.querySelectorAll('[data-hi]')], row => { S.shopOther.splice(+row.dataset.hi, 1); save(); render(); });
  app.querySelectorAll('[data-hdone]').forEach(b => b.onclick = () => { S.shopOther.splice(+b.dataset.hdone, 1); save(); render(); });
  if (q('[data-addpantry]')) q('[data-addpantry]').onclick = () => pickShopFood('pantry');
  if (q('#up')) q('#up').onchange = e => { S.usePantry = e.target.checked; save(); };
  if (q('#ac')) q('#ac').onchange = e => { S.autoConsume = e.target.checked; save(); };
  app.querySelectorAll('[data-have]').forEach(b => b.onclick = () => { const id = b.dataset.have, l = shopLines().find(x => x.f === id); if (!l) return; setPantry(id, pantryG(id) + l.g); S.extras = S.extras.filter(e => e.f !== id); if (!S.usePantry) S.hiddenShop.push(id); save(); render(); });
  app.querySelectorAll('[data-drop]').forEach(b => b.onclick = () => { S.extras = S.extras.filter(e => e.f !== b.dataset.drop); S.hiddenShop.push(b.dataset.drop); save(); render(); });
  if (q('#showh')) q('#showh').onclick = () => { S.hiddenShop = []; save(); render(); };
  if (q('#shareList')) q('#shareList').onclick = () => {
    const txt = t('shoptitle') + '\n\n' + shopLines().map(l => `• ${fname(foodById(l.f))} — ${r0(l.g)} g`).concat(S.shopOther.map(o => `• ${o.n}${(o.q || 1) > 1 ? ' ×' + o.q : ''}`)).join('\n');
    if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else if (navigator.clipboard) { navigator.clipboard.writeText(txt); toast(t('copied')); }
  };
  app.querySelectorAll('[data-pi]').forEach(r => r.onclick = () => pantrySheet(r.dataset.pi));
  makeSwipeDelete([...app.querySelectorAll('[data-pi]')], row => { setPantry(row.dataset.pi, 0); save(); render(); });
  if (q('[data-pclear]')) q('[data-pclear]').onclick = () => { askConfirm(t('pantryclearask'), () => { S.pantry = []; save(); render(); }); };
  app.querySelectorAll('[data-pfav]').forEach(b => b.onclick = e => { e.stopPropagation(); const id = b.dataset.pfav; S.favs = S.favs.includes(id) ? S.favs.filter(x => x !== id) : S.favs.concat(id); save(); b.textContent = S.favs.includes(id) ? '★' : '☆'; });
  app.querySelectorAll('[data-miss]').forEach(b => b.onclick = () => { recipesFromPantry()[+b.dataset.miss].missing.forEach(m => addExtra(m.f, m.g)); save(); toast(t('saved')); render(); });
}
function pantrySheet(id) {
  const f = foodById(id);
  const sh = openSheet(fname(f), `<div class="row" style="border:0"><div class="thumb">${f.emoji || '🍽️'}</div><div class="grow bold">${esc(fname(f))}</div><button id="pf" class="amber" style="font-size:28px">${S.favs.includes(id) ? '★' : '☆'}</button></div><div class="muted" id="cur" style="margin:-4px 0 8px"></div>
    <div class="field"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="decimal" id="g" placeholder="${t('amount')}"><span>g</span></div>
    <div class="grams">${[50, 100, 250, 500].map(g => `<button class="chip" data-g="${g}">${g}</button>`).join('')}</div>
    <div class="row" style="border:0"><div class="grow">${t('expires')}</div><input type="date" id="pexp" value="${esc(((S.pantry.find(p => p.f === id)) || {}).exp || '')}" style="width:auto"></div>
    <button class="btn primary" id="plus">${t('addg')}</button><p></p><button class="btn" id="minus" style="width:100%;padding:14px">${t('subg')}</button><p></p><button class="btn danger" id="rm" style="width:100%">${t('removepantry')}</button>`, { onClose: render });
  const g = sh.body.querySelector('#g'), cur = sh.body.querySelector('#cur');
  const upd = () => { cur.textContent = `${t('inpantry')}: ${r0(pantryG(id))} g`; };
  upd();
  sh.body.querySelector('#pf').onclick = e => { S.favs = S.favs.includes(id) ? S.favs.filter(x => x !== id) : S.favs.concat(id); save(); e.target.textContent = S.favs.includes(id) ? '★' : '☆'; };
  sh.body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { g.value = b.dataset.g; });
  sh.body.querySelector('#plus').onclick = () => { const x = num(g.value); if (x > 0) { setPantry(id, pantryG(id) + x); const pp = S.pantry.find(z => z.f === id); if (pp && pendE) { pp.exp = pendE; pendE = ''; } save(); g.value = ''; upd(); } };
  sh.body.querySelector('#minus').onclick = () => { const x = num(g.value); if (x > 0) { setPantry(id, Math.max(pantryG(id) - x, 0)); save(); g.value = ''; upd(); if (pantryG(id) <= 0) sh.close(); } };
  let pendE; sh.body.querySelector('#pexp').onchange = e => { const p = S.pantry.find(x => x.f === id); if (p) { p.exp = e.target.value || undefined; save(); } else pendE = e.target.value; };
  sh.body.querySelector('#rm').onclick = () => { setPantry(id, 0); save(); sh.close(); };
}

