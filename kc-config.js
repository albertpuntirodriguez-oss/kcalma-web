'use strict';
// --- Configuració ---
async function exportBackup() { S.lastBackup = Date.now(); save(); download(`Kcalma-${today()}.json`, JSON.stringify({ app: 'Kcalma-web', version: 2, data: S, photos: await phAll() }), 'application/json'); render(); }
function backupBannerHTML() {
  if (S.meals.length + S.weights.length + S.workouts.length < 5 || Date.now() < S.backupSnooze) return '';
  const days = S.lastBackup ? Math.floor((Date.now() - S.lastBackup) / 864e5) : -1; if (days >= 0 && days < 7) return '';
  return `<div class="card" style="border:1.5px solid var(--amber)"><div class="small">${days < 0 ? t('backupnever') : t('backupwarn', days)}</div><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="bknow">${t('backupnow')}</button><button class="btn" id="bklater">${t('later2')}</button></div></div>`;
}
function download(name, text, type) {
  const blob = new Blob([text], { type });
  const file = new File([blob], name, { type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(() => {}); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}
const csvN = n => String(Math.round(n * 10) / 10).replace('.', ',');
function accountSheet(done) {
  if (typeof cloudUser === 'function' && cloudUser()) {
    const sh = openSheet(t('account'), `<div class="card"><div class="row"><span class="grow">${esc(cloudUser().email)}</span><b class="brand">✓</b></div></div><p class="muted small center">${t('synced')}</p><button class="btn primary" id="snow">${t('syncnow')}</button>`);
    sh.body.querySelector('#snow').onclick = async () => { await cloudPush(); toast('✓ ' + t('synced')); sh.close(); done && done(); };
    return;
  }
  const sh = openSheet(t('account'), `<div class="card"><input type="email" id="ae" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc((S.account || {}).email || '')}" placeholder="${t('email')}"><input type="password" id="ap" autocomplete="new-password" placeholder="${t('password')}" style="margin-top:8px"></div><button class="btn primary" id="aok">${t('save')}</button>`);
  sh.body.querySelector('#aok').onclick = async () => { S.account = S.account || {}; S.account.email = sh.body.querySelector('#ae').value.trim(); const pw = sh.body.querySelector('#ap').value; if (pw) S.account.h = await sha(pw); save(); sh.close(); done && done(); };
}
function settingsSheet() {
  const sh = openSheet(t('settings'), `
    <div class="tip">${t('install')}</div>
    <div class="card"><button class="row" id="nmb" style="width:100%"><span class="grow">${t('nameq')}</span><span class="muted">${esc(S.name) || t('noname')}</span><span class="muted">›</span></button>
      <select id="lg">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" ${S.lang === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <div class="row" style="border:0;margin-top:6px"><div class="grow">${t('showwater')}</div><input type="checkbox" id="wt" ${S.showWater ? 'checked' : ''} style="width:26px;height:26px"></div></div>
    <h2>${t('supps')}</h2><div class="card">${S.supps.map(x => `<div class="row"><div class="grow">${esc(x.name)}<div class="muted small"><button data-sdose="${x.id}" class="brand" style="font-size:14px;padding:0">${x.dose ? esc(x.dose) : '+ ' + t('suppdose')}</button></div></div><button class="muted" data-st2="${x.id}" style="font-size:15px;padding:4px 8px">${x.time ? '🕐 ' + x.time : '🕐 +'}</button><button class="red" data-sd="${x.id}" style="font-size:22px">✕</button></div>`).join('')}<button class="row" style="width:100%" id="sadd"><span class="thumb">＋</span><span class="grow">${t('addsupp')}</span></button></div>
    <div class="card"><button class="row" style="width:100%" id="acc"><span class="thumb">👤</span><span class="grow" style="text-align:left;min-width:0">${t('account')}${(S.account || {}).email ? `<div class="muted small" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(S.account.email)}</div>` : ''}</span><span class="muted">›</span></button></div>
    <div class="card"><button class="row" style="width:100%" id="impd"><span class="thumb">📥</span><span class="grow" style="text-align:left">${t('impdiet')}</span><span class="muted">›</span></button></div>
    <div class="card"><label class="row"><div class="grow">${t('usepantry')}</div><input type="checkbox" id="up" ${S.usePantry ? 'checked' : ''} style="width:26px;height:26px"></label>
      <label class="row" style="border:0"><div class="grow">${t('autoconsume')}</div><input type="checkbox" id="ac" ${S.autoConsume ? 'checked' : ''} style="width:26px;height:26px"></label></div>
    <h2>${t('backup')}</h2><div class="card"><button class="row" style="width:100%" id="ex"><span class="grow">${t('export')}</span></button><label class="row" style="width:100%;cursor:pointer"><span class="grow">${t('import')}</span><input type="file" id="im" accept=".json,application/json" style="display:none"></label></div>
    <h2>${t('csvt')}</h2><div class="card"><button class="row" style="width:100%" id="c1"><span class="grow">${t('csvmeals')}</span></button><button class="row" style="width:100%" id="c2"><span class="grow">${t('csvweights')}</span></button></div>
    <h2>${t('legal')}</h2><div class="card small"><p>${t('legalmed')}</p><p>${t('legalpriv')}</p></div>
 <button class="btn" id="lgo" style="width:100%;margin-top:10px">${t('logout')}</button>
    <button class="btn danger" id="clr" style="width:100%;margin-top:10px">${t('clearall')}</button>`, { onClose: render });
  const b = sh.body;
  b.querySelector('#nmb').onclick = () => actionSheet(S.name || t('nameq'), [{ label: t('editname'), run: () => {
    const ns = openSheet(t('editname'), `<div class="card"><input type="text" id="nm2" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(S.name)}" placeholder="${t('yourname')}"></div><button class="btn primary" id="nok">${t('save')}</button>`);
    ns.body.querySelector('#nok').onclick = () => { S.name = ns.body.querySelector('#nm2').value.trim(); save(); ns.close(); sh.close(); render(); settingsSheet(); };
    ns.body.querySelector('#nm2').focus();
  } }]);
  b.querySelector('#lg').onchange = e => { S.lang = e.target.value; document.documentElement.lang = S.lang; save(); sh.close(); render(); };
  b.querySelector('#wt').onchange = e => { S.showWater = e.target.checked; save(); };
  b.querySelector('#ex').onclick = () => exportBackup();
  b.querySelectorAll('[data-sd]').forEach(x => x.onclick = () => { S.supps = S.supps.filter(y => y.id !== x.dataset.sd); save(); sh.close(); settingsSheet(); });
  b.querySelectorAll('[data-st2]').forEach(x => x.onclick = () => { const su = S.supps.find(y => y.id === x.dataset.st2); askText(t('supptime'), 'HH:MM', su.time || '', v => { v = v.trim(); if (!v) delete su.time; else if (/^\d{1,2}:\d{2}$/.test(v)) su.time = v.padStart(5, '0'); save(); sh.close(); settingsSheet(); }); });
  b.querySelectorAll('[data-sdose]').forEach(x => x.onclick = () => { const su = S.supps.find(y => y.id === x.dataset.sdose); askText(t('suppdose'), t('suppdoseph'), su.dose || suppDose(su.name), v => { su.dose = v.trim(); save(); sh.close(); settingsSheet(); }); });
  b.querySelector('#sadd').onclick = () => { const add = n => { if (n && n.trim()) { setTimeout(() => askText(t('suppdose'), t('suppdoseph'), suppDose(n), d => { S.supps.push({ id: 'su' + uid(), name: n.trim(), dose: d.trim() }); save(); sh.close(); settingsSheet(); }), 250); } };
    actionSheet(t('addsupp'), ['Creatina', 'Proteïna', 'Vitamina D', 'Omega-3', 'Magnesi', 'Multivitamínic'].map(n => ({ label: n, run: () => add(n) })).concat([{ label: t('suppother'), run: () => askText(t('addsupp'), t('suppname'), '', n => add(n)) }])); };
  b.querySelector('#im').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(async x => { const o = JSON.parse(x); if (o.app !== 'Kcalma-web' || !o.data) throw 0; S = Object.assign(DEFAULT(), o.data); save(); for (const [id, d] of Object.entries(o.photos || {})) { await phPut(id, await (await fetch(d)).blob()); } sh.close(); render(); toast(t('restored')); }).catch(() => alert(t('badfile')));
  };
  b.querySelector('#c1').onclick = () => download('Kcalma-apats.csv', '﻿Data;Apat;Nom;Kcal;Proteina;Hidrats;Greixos\n' + [...S.meals].sort((a, c) => a.ts - c.ts).map(m => [m.day, m.type, '"' + m.title.replace(/"/g, '""') + '"', csvN(m.kcal), csvN(m.protein), csvN(m.carbs), csvN(m.fat)].join(';')).join('\n'), 'text/csv');
  b.querySelector('#c2').onclick = () => download('Kcalma-pes.csv', '﻿Data;Pes (kg)\n' + S.weights.map(w => `${w.day};${csvN(w.kg)}`).join('\n'), 'text/csv');
  b.querySelector('#acc').onclick = () => accountSheet(() => { sh.close(); settingsSheet(); });
  b.querySelector('#impd').onclick = importDietSheet;
  b.querySelector('#up').onchange = e => { S.usePantry = e.target.checked; save(); };
  b.querySelector('#ac').onchange = e => { S.autoConsume = e.target.checked; save(); };
  b.querySelector('#lgo').onclick = () => { askConfirm(t('logoutask'), async () => { const was = !!(typeof cloudUser === 'function' && cloudUser()); if (!(await cloudSignOut())) { toast(t('c_net')); return; } if (was) { const lg = S.lang; S = DEFAULT(); S.lang = lg; } else { S.account = null; S.onboarded = false; } S.loggedOut = true; save(); sh.close(); render(); onboarding(false); }); };
  b.querySelector('#clr').onclick = () => { askConfirm(t('clearask'), () => { S = DEFAULT(); save(); phClear(); sh.close(); render(); }); };
}


// ---------- Pla de treball (benvinguda i càlcul d'objectius) ----------
const IFAC = [0.8, 1, 1.2], JFAC = [1.3, 1.45, 1.6];
const BODYFAT = [12, 14, 12, 16, 20, 24, 30, 38];
const GOALS = ['loseWeight', 'loseFat', 'maintain', 'gainMuscle'];
const isLoss = g => g === 0 || g === 1;
function planCalc(p) {
  const ebf = p.bodyFat == null ? null : Math.min(p.bodyFat + (p.sex === 'f' ? 8 : 0), 48);
  const lbm = ebf == null ? null : p.w * (1 - ebf / 100);
  const bmr = lbm != null ? 370 + 21.6 * lbm : 10 * p.w + 6.25 * p.h - 5 * p.a + (p.sex === 'm' ? 5 : -161);
  const net = (met, i, min) => Math.max(met * IFAC[i] - 1, 0) * p.w * min / 60;
  let train = 0;
  if (p.days > 0) {
    let rem = p.days, total = 0;
    for (let k = 0; k < 5; k++) {
      const n = Math.min(p.counts[k] || 0, rem); if (n <= 0) continue;
      total += n * net(TMET[k], p.ints[k] ?? 1, p.mins[k] ?? 60); rem -= n;
    }
    total += rem * net(5, 1, 60); train = total / 7;
  }
  const maint = bmr * JFAC[p.job] + train;
  const adj = p.goal === 2 ? 0 : isLoss(p.goal) ? [-0.10, -0.15, -0.20][p.pace] : [0.05, 0.10, 0.15][p.pace];
  const kcal = Math.round(Math.max(maint * (1 + adj), p.sex === 'm' ? 1500 : 1200) / 10) * 10;
  let protein;
  if (lbm != null) protein = Math.round(lbm * [2.4, 2.7, 2.0, 2.3][p.goal]);
  else protein = Math.round(p.w * (p.goal === 1 ? 2.2 : p.goal === 2 ? 1.6 : 1.8));
  const fat = Math.round(Math.max(lbm != null ? .9 * lbm : .8 * p.w, kcal * .25 / 9));
  const carbs = Math.max(Math.round((kcal - protein * 4 - fat * 9) / 4), 50);
  return { kcal, protein, carbs, fat };
}
const planValid = p => p.a >= 14 && p.a <= 90 && p.h >= 120 && p.h <= 230 && p.w >= 30 && p.w <= 250 && p.days >= 0 && p.days <= 14;
const sha = async x => { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(x)); return [...new Uint8Array(b)].map(v => v.toString(16).padStart(2, '0')).join(''); } catch (e) { return ''; } };
function onboarding(redo) {
  const D = { sex: 'm', a: 25, h: 175, w: 75, bodyFat: null, job: 0, days: 3, counts: [0, 0, 0, 0, 0], mins: [60, 60, 60, 60, 60], ints: [1, 1, 1, 1, 1], goal: 1, pace: 1 };
  const P = Object.assign(D, S.profile || {});
  P.counts = (P.counts || D.counts).slice(); P.mins = (P.mins || D.mins).slice(); P.ints = (P.ints || D.ints).slice();
  if (!S.profile && latestWeight()) P.w = latestWeight();
  const sh = openSheet('', '', { full: true });
  const body = sh.body;
  const seg = (id, opts, cur) => `<div class="seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const stepper = (id, val, label) => `<div class="row" style="border:0;padding:6px 0"><div class="grow">${label}</div><div class="step"><button data-st="${id}" data-d="-1">−</button><b>${val}</b><button data-st="${id}" data-d="1">＋</button></div></div>`;
  const assigned = () => Math.min(P.counts.reduce((a, b) => a + b, 0), P.days);
  let step = redo ? 2 : 1; const LAST = 5;
  const draw = () => {
    const keep = body.scrollTop; const y = window.scrollY;
    const sx = P.sex === 'f' ? 'f' : 'm';
    const types = [0, 1, 2, 3, 4].map(k => {
      const n = P.counts[k] || 0;
      return stepper('c' + k, n, `<span style="font-weight:${n > 0 ? 700 : 400}">${t('wp_t' + k)}</span>`) + (n > 0 ? `${stepper('m' + k, (P.mins[k] || 60) + ' min', `<span class="small">${t('wp_minutes')}</span>`)}${seg('i' + k, [0, 1, 2].map(i => [i, t('wp_i' + i)]), P.ints[k] ?? 1)}` : '');
    }).join('');
    const res = planValid(P) ? planCalc(P) : null;
    const secAcc = `<div class="lbl">${t('yourname')}</div><input type="text" id="nm" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(S.name)}" placeholder="${t('yourname')}">
      <div class="lbl">${t('acctitle')}</div><input type="email" id="em" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc((S.account || {}).email || '')}" placeholder="${t('email')}">
      <input type="password" id="pw" autocomplete="new-password" placeholder="${t('password')}" style="margin-top:8px">
      <p class="muted small">${t('accnote')}</p>${cloudOn() ? `<button id="hasacc" style="display:block;width:100%;background:none;border:0;color:var(--accent);font:inherit;font-weight:600;padding:14px 0 4px;cursor:pointer">${t('havacc')}</button><button class="btn" id="gglbtn" style="width:100%;padding:14px;margin-top:10px">${t('google')}</button>` : ''}`;
    const secBody = `<div class="lbl">${t('sex')}</div>${seg('sx', [['m', t('male')], ['f', t('female')]], P.sex)}
      <div class="field" style="gap:8px"><div style="flex:1"><div class="lbl" style="margin-top:0">${t('age')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="numeric" autocomplete="off" id="ag" value="${P.a}"></div>
        <div style="flex:1"><div class="lbl" style="margin-top:0">${t('height')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="decimal" autocomplete="off" id="hg" value="${P.h}"></div>
        <div style="flex:1"><div class="lbl" style="margin-top:0">${t('weightkg')}</div><input class="numbox" style="width:100%!important" type="text" inputmode="decimal" autocomplete="off" id="wg" value="${P.w}"></div></div>
      <div class="lbl">${t('wp_body')}</div>
      <div class="bodies">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<button class="bodyc ${P.bodyIdx === i ? 'on' : ''}" data-b="${i}"><img src="body-${sx}${i + 1}.png" alt=""><b>${i + 1}</b><span>${t('bf' + i + (sx === 'f' ? 'f' : ''))}</span></button>`).join('')}</div>
      <button class="row" style="width:100%;border:0" data-b="-1"><span class="grow">${t('wp_bodyunknown')}</span>${P.bodyFat == null ? '<b class="brand">✓</b>' : ''}</button>
      <p class="muted small">${t('wp_bodynote')}</p>`;
    const secAct = `<div class="lbl">${t('wp_job')}</div>${[0, 1, 2].map(j => `<button class="opt ${P.job === j ? 'on' : ''}" data-j="${j}"><span class="grow">${t('wp_j' + j)}</span>${P.job === j ? '<b class="brand">✓</b>' : ''}</button>`).join('')}
      <div class="lbl" style="text-align:center;margin-top:24px">${t('wp_days')}</div><div class="card" style="margin:10px 0 0;display:flex;justify-content:center;padding:18px"><div class="step"><button data-st="days" data-d="-1">−</button><b>${P.days} ${t('wp_sessions')}</b><button data-st="days" data-d="1">＋</button></div></div>`;
    const secGoal = `<div class="lbl">${t('wp_goal')}</div>${[0, 1, 2, 3].map(g => `<button class="opt ${P.goal === g ? 'on' : ''}" data-g="${g}"><span class="grow">${t('wp_g' + g)}</span>${P.goal === g ? '<b class="brand">✓</b>' : ''}</button>`).join('')}
      ${P.goal !== 2 ? `<div class="lbl" style="margin-top:24px">${t('wp_pace')}</div><div id="pc" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${[0, 1, 2].map(i => `<button class="opt ${P.pace === i ? 'on' : ''}" data-v="${i}" style="justify-content:center;text-align:center;margin:0;padding:14px 4px;font-size:15px">${t('wp_p' + i)}</button>`).join('')}</div>` : ''}`;
    const secRes = res ? `<div class="card center"><div class="big" style="font-size:42px;font-weight:800">${res.kcal} <span style="font-size:18px">kcal</span></div>
        <div class="stats" style="justify-content:center"><div>${res.protein} g<span>${t('protein')}</span></div><div>${res.carbs} g<span>${t('carbs')}</span></div><div>${res.fat} g<span>${t('fat')}</span></div></div>
        <p class="muted small" style="margin:0">${t(isLoss(P.goal) ? 'wp_closs' : P.goal === 3 ? 'wp_cgain' : 'wp_ckeep')}</p></div>` : `<p class="red small center">${t('needdata')}</p>`;
    const secs = { 1: secAcc, 2: secBody, 3: secAct, 4: secGoal, 5: secRes };
    const first = redo ? 2 : 1;
    const canNext = step !== 2 || planValid(P);
    body.innerHTML = `<div class="welcome">${step === 1 && !redo ? `<img class="logo" src="icon-192.png" alt="">` : ''}<p class="muted small" style="margin:0">${t('wstep')} ${step - first + 1} / ${LAST - first + 1}</p><h1>${t('wt' + step)}</h1>${step === 1 ? `<p class="muted">${t('wsub')}</p>` : ''}</div>
      ${secs[step]}
      ${step === LAST ? `<button class="btn primary" id="go" ${res ? '' : 'disabled'} style="margin-top:28px">${t('wp_apply')}</button><p class="muted small center">${t('wp_note')}</p><button class="btn" id="skip" style="width:100%;padding:14px;margin-top:16px">${redo ? t('cancel') : t('wnoapply')}</button>` : `<button class="btn primary" id="nx" ${canNext ? '' : 'disabled'} style="margin-top:28px">${t('wnext')}</button>`}
      ${step > first ? `<button class="btn" id="bk" style="width:100%;padding:14px;margin-top:8px">${t('wback')}</button>` : ''}`;
    window.scrollTo(0, y);
    const grab = () => { const nm = body.querySelector('#nm'); if (nm) S.name = nm.value.trim(); const em = body.querySelector('#em'); if (em) { S.account = S.account || {}; S.account.email = em.value.trim(); const pw = body.querySelector('#pw'); if (pw && pw.value) S.account.pw = pw.value; } if (body.querySelector('#ag')) { P.a = Math.round(num(body.querySelector('#ag').value)); P.h = num(body.querySelector('#hg').value); P.w = num(body.querySelector('#wg').value); } };
    const hasacc = body.querySelector('#hasacc'); if (hasacc) hasacc.onclick = () => { grab(); cloudSignInSheet(() => { if (S.onboarded) { sh.close(); render(); } else draw(); }); };
    const gb = body.querySelector('#gglbtn'); if (gb) gb.onclick = async () => { grab(); gb.disabled = true; const r = await cloudGoogle(); gb.disabled = false; if (r !== true) { if (r) toast(r); return; } await cloudPull(true); const u = cloudUser(); S.account = S.account || {}; S.account.email = u.email; delete S.account.pw; if (!S.name && u.displayName) S.name = u.displayName.split(' ')[0]; save(); if (S.onboarded) { sh.close(); render(); } else { step++; draw(); } };
    const nx = body.querySelector('#nx'); if (nx) nx.onclick = async () => { grab(); if (body.querySelector('#em') && !(typeof cloudUser === 'function' && cloudUser())) {
      const em = S.account && S.account.email, pw = S.account && S.account.pw;
      if (!em || !pw) { toast(t('c_need')); return; }
      if (!cloudOn()) { toast(t('c_net')); return; }
      nx.disabled = true; const r = await cloudSignUp(em, pw); nx.disabled = false;
      if (r !== true) { if (r === t('c_inuse')) { toast(r); cloudSignInSheet(() => { if (S.onboarded) { sh.close(); render(); } else { step++; draw(); } }, pw); } else toast(r); return; }
      delete S.account.pw;
    } step++; body.scrollTop = 0; window.scrollTo(0, 0); draw(); };
    const bk = body.querySelector('#bk'); if (bk) bk.onclick = () => { grab(); step--; body.scrollTop = 0; window.scrollTo(0, 0); draw(); };
    ['#ag', '#hg', '#wg'].forEach(q => body.querySelector(q) && (body.querySelector(q).onchange = () => { grab(); draw(); }));
    body.querySelectorAll('#sx [data-v]').forEach(b => b.onclick = () => { grab(); P.sex = b.dataset.v; draw(); });
    body.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { grab(); const i = +b.dataset.b; P.bodyFat = i < 0 ? null : BODYFAT[i]; P.bodyIdx = i < 0 ? null : i; draw(); });
    body.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { grab(); P.job = +b.dataset.j; draw(); });
    body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { grab(); P.goal = +b.dataset.g; draw(); });
    body.querySelectorAll('#pc [data-v]').forEach(b => b.onclick = () => { grab(); P.pace = +b.dataset.v; draw(); });
    [0, 1, 2, 3, 4].forEach(k => body.querySelectorAll(`#i${k} [data-v]`).forEach(b => b.onclick = () => { grab(); P.ints[k] = +b.dataset.v; draw(); }));
    body.querySelectorAll('[data-st]').forEach(b => b.onclick = () => {
      grab(); const id = b.dataset.st, d = +b.dataset.d;
      if (id === 'days') { P.days = Math.max(0, Math.min(14, P.days + d)); let over = P.counts.reduce((a, c) => a + c, 0) - P.days; for (let k = 4; k >= 0 && over > 0; k--) { const r = Math.min(P.counts[k], over); P.counts[k] -= r; over -= r; } }
      else if (id[0] === 'c') { const k = +id.slice(1), others = P.counts.reduce((a, c, i) => a + (i === k ? 0 : c), 0); P.counts[k] = Math.max(0, Math.min((P.counts[k] || 0) + d, P.days - others)); }
      else if (id[0] === 'm') { const k = +id.slice(1); P.mins[k] = Math.max(15, Math.min((P.mins[k] || 60) + 15 * d, 300)); }
      draw();
    });
    if (step === LAST) body.querySelector('#skip').onclick = () => { grab(); S.onboarded = true; const fin = () => { save(); sh.close(); render(); }; if (S.account && S.account.pw) { const pw = S.account.pw; delete S.account.pw; sha(pw).then(h => { S.account.h = h; fin(); }); } else fin(); };
    if (step === LAST) body.querySelector('#go').onclick = () => {
      grab(); if (!planValid(P)) { draw(); return; }
      S.goals = planCalc(P); S.profile = JSON.parse(JSON.stringify(P)); S.onboarded = true;
      setWeight(today(), P.w);
      const finish = () => { save(); sh.close(); render(); };
      if (S.account && S.account.pw) { const pw = S.account.pw; delete S.account.pw; sha(pw).then(h => { S.account.h = h; finish(); }); } else finish();
    };
  };
  draw();
}

// ---------- Arrencada ----------
Promise.all([fetch('foods.json').then(r => r.json()), fetch('recipes.json').then(r => r.json()), fetch('servings.json').then(r => r.json())])
  .then(([f, r, s]) => { FOODS = f; RECIPES = r; SERV = s; normAll(); document.documentElement.lang = S.lang; render(); if (!S.onboarded) onboarding(false); importSharedRecipe(); })
  .catch(() => { app.innerHTML = '<p class="center" style="margin-top:40vh">No s’han pogut carregar les dades.</p>'; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});

// "Desat": confirmació visible quan es desa alguna cosa
document.addEventListener('change', e => { if (e.target.matches && e.target.matches('[data-g], [data-margin], #rn, #nw, #w, #gdate, #nm2')) toast('✓ ' + t('saved')); }, true);
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && b.textContent.trim() === t('save')) setTimeout(() => toast('✓ ' + t('saved')), 50); }, true);

// pantalla d'inici: el logo mig segon abans d'entrar
(() => { const sp = document.getElementById('splash'); if (!sp) return; setTimeout(() => { sp.classList.add('out'); setTimeout(() => sp.remove(), 350); }, 500); })();

