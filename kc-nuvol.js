'use strict';
// ---------- Compte al núvol (Firebase): inici de sessió i còpia de les dades ----------
const FB_CFG = { apiKey: 'AIzaSyAZOuAUH84m2giv5XYEMfgA6AOsQ-syy0g', authDomain: 'kcalma-app.firebaseapp.com', projectId: 'kcalma-app', storageBucket: 'kcalma-app.firebasestorage.app', messagingSenderId: '382958853037', appId: '1:382958853037:web:b3d2920c9351e5ba06df24' };
let FBA = null, FBD = null, cloudTimer = null, cloudBusy = false;
try { if (window.firebase) { firebase.initializeApp(FB_CFG); FBA = firebase.auth(); FBD = firebase.firestore(); } } catch (e) { FBA = FBD = null; }
const cloudOn = () => !!(FBA && FBD);
const cloudUser = () => (FBA && FBA.currentUser) || null;
const cloudErr = e => {
  const c = (e && e.code) || '';
  if (c.includes('email-already-in-use')) return t('c_inuse');
  if (c.includes('weak-password')) return t('c_weak');
  if (c.includes('invalid-email')) return t('c_bademail');
  if (c.includes('network')) return t('c_net');
  if (c.includes('too-many')) return t('c_many');
  return t('c_bad');
};
async function cloudSignUp(email, pw) {
  if (!cloudOn()) return t('c_net');
  try { if (cloudUser() && cloudUser().email === email) return true; const c = await FBA.createUserWithEmailAndPassword(email, pw); try { FBA.languageCode = S.lang || 'ca'; await c.user.sendEmailVerification(); } catch (e) {} await cloudPush(); return true; } catch (e) { return cloudErr(e); }
}
async function cloudSignIn(email, pw) {
  if (!cloudOn()) return t('c_net');
  try { await FBA.signInWithEmailAndPassword(email, pw); return true; } catch (e) { return cloudErr(e); }
}
async function cloudGoogle() {
  if (!cloudOn()) return t('c_net');
  try { await FBA.signInWithPopup(new firebase.auth.GoogleAuthProvider()); return true; }
  catch (e) { const c = (e && e.code) || ''; if (c.includes('popup-closed') || c.includes('cancelled')) return ''; if (c.includes('popup-blocked')) return t('c_popup'); return cloudErr(e); }
}
async function cloudSignOut() { try { if (cloudUser()) { if (!(await cloudPush())) return false; await FBA.signOut(); } return true; } catch (e) { return false; } }
function cloudPayload() { return JSON.stringify(Object.assign({}, S, { account: null })); }
async function cloudPush() {
  const u = cloudUser(); if (!u || cloudBusy) return false;
  const s = cloudPayload(); if (s.length > 950000) { toast(t('c_big')); return false; }
  try { await FBD.collection('users').doc(u.uid).set({ s, t: S.editedAt || Date.now() }); return true; } catch (e) { return false; }
}
function cloudSchedule() { if (!cloudUser()) return; clearTimeout(cloudTimer); cloudTimer = setTimeout(cloudPush, 2500); }
// Baixa les dades del núvol. force: les aplica sempre; si no, només si són més noves que les d'aquest mòbil.
async function cloudPull(force) {
  const u = cloudUser(); if (!u) return false;
  try {
    const d = await FBD.collection('users').doc(u.uid).get();
    if (!d.exists) { await cloudPush(); return false; }
    const c = d.data(); if (!force && !(c.t > (S.editedAt || 0))) { if ((S.editedAt || 0) > c.t) cloudSchedule(); return false; }
    cloudBusy = true;
    const acc = S.account; S = Object.assign(DEFAULT(), JSON.parse(c.s), { account: acc || { email: u.email } }); S.editedAt = c.t; S.onboarded = true;
    localStorage.setItem(KEY, JSON.stringify(S)); cloudBusy = false;
    if (typeof normAll === 'function') normAll();
    render(); return true;
  } catch (e) { cloudBusy = false; return false; }
}
function cloudSignInSheet(done, pre) {
  const sh = openSheet(t('signin'), `<div class="card"><input type="email" id="se" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc((S.account || {}).email || '')}" placeholder="${t('email')}"><input type="password" id="sp" autocomplete="current-password" placeholder="${t('password')}" style="margin-top:8px"></div><div class="muted small center" id="serr" style="color:var(--red)"></div><button class="btn primary" id="sok">${t('signin')}</button><button class="btn" id="sgl" style="width:100%;margin-top:10px">${t('google')}</button><button id="sforgot" style="display:block;width:100%;background:none;border:0;color:var(--accent);font:inherit;padding:14px 0 4px;cursor:pointer">${t('forgot')}</button>`);
  sh.body.querySelector('#sforgot').onclick = async () => { const em = sh.body.querySelector('#se').value.trim(); const er = sh.body.querySelector('#serr'); if (!em) { er.textContent = t('c_bademail'); return; } try { FBA.languageCode = S.lang || 'ca'; await FBA.sendPasswordResetEmail(em); er.style.color = 'var(--text)'; er.textContent = t('c_resetsent'); } catch (e) { er.style.color = 'var(--red)'; er.textContent = cloudErr(e); } };
  sh.body.querySelector('#sgl').onclick = async () => { const r = await cloudGoogle(); if (r !== true) { sh.body.querySelector('#serr').textContent = r; return; } const u = cloudUser(); S.account = S.account || {}; S.account.email = u.email; await cloudPull(true); save(); sh.close(); done && done(); };
  if (pre) sh.body.querySelector('#sp').value = pre;
  const go = sh.body.querySelector('#sok');
  go.onclick = async () => {
    const em = sh.body.querySelector('#se').value.trim(), pw = sh.body.querySelector('#sp').value; if (!em || !pw) return;
    go.disabled = true; const r = await cloudSignIn(em, pw);
    if (r !== true) { sh.body.querySelector('#serr').textContent = r; go.disabled = false; return; }
    S.account = S.account || {}; S.account.email = em; delete S.account.pw;
    await cloudPull(true); save(); sh.close(); done && done();
  };
}
if (cloudOn()) {
  FBA.onAuthStateChanged(u => { if (u) cloudPull(false); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') cloudPull(false); });
}
