'use strict';
// ---------- Compte al núvol (Firebase): inici de sessió i còpia de les dades ----------
const FB_CFG = { apiKey: 'AIzaSyAZOuAUH84m2giv5XYEMfgA6AOsQ-syy0g', authDomain: 'kcalma-app.firebaseapp.com', projectId: 'kcalma-app', storageBucket: 'kcalma-app.firebasestorage.app', messagingSenderId: '382958853037', appId: '1:382958853037:web:b3d2920c9351e5ba06df24' };
let FBA = null, FBD = null, cloudTimer = null, cloudBusy = false;
try { if (window.firebase) { firebase.initializeApp(FB_CFG); FBA = firebase.auth(); FBD = firebase.firestore(); } } catch (e) { FBA = FBD = null; }
const googleBtn = id => `<button id="${id}" style="display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:10px;padding:13px;border-radius:12px;border:1px solid #dadce0;background:#fff;color:#1f1f1f;font:inherit;font-weight:500;cursor:pointer"><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>${t('google')}</button>`;
const appleBtn = id => `<button id="${id}" style="display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:10px;padding:13px;border-radius:12px;border:1px solid #6b6b70;background:#000;color:#fff;font:inherit;font-weight:500;cursor:pointer"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M17.05 12.04c-.03-2.77 2.26-4.1 2.36-4.17-1.29-1.88-3.29-2.14-4-2.17-1.7-.17-3.32 1-4.18 1-.87 0-2.19-.98-3.6-.95-1.85.03-3.56 1.08-4.51 2.74-1.93 3.34-.49 8.28 1.38 10.99.92 1.33 2.01 2.82 3.44 2.77 1.38-.05 1.9-.89 3.57-.89 1.66 0 2.13.89 3.58.86 1.48-.03 2.42-1.35 3.33-2.68 1.05-1.54 1.48-3.03 1.51-3.1-.03-.01-2.9-1.11-2.93-4.4zM14.3 3.9c.76-.92 1.27-2.2 1.13-3.47-1.09.04-2.41.73-3.19 1.64-.7.81-1.31 2.1-1.15 3.34 1.22.09 2.45-.62 3.21-1.51z"/></svg>${t('apple')}</button>`;
const cloudOn = () => !!(FBA && FBD);
const cloudUser = () => (FBA && FBA.currentUser) || null;
const cloudErr = e => {
  const c = (e && e.code) || '';
  if (c.includes('email-already-in-use')) return t('c_inuse');
  if (c.includes('weak-password')) return t('c_weak');
  if (c.includes('invalid-email')) return t('c_bademail');
  if (c.includes('network')) return t('c_net');
  if (c.includes('too-many')) return t('c_many');
  if (c.includes('operation-not-allowed')) return t('c_gnoton');
  if (c.includes('unauthorized-domain')) return t('c_gdomain');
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
async function cloudOAuth(kind) {
  if (!cloudOn()) return t('c_net');
  try { await FBA.signInWithPopup(kind === 'apple' ? new firebase.auth.OAuthProvider('apple.com') : new firebase.auth.GoogleAuthProvider()); return true; }
  catch (e) { const c = (e && e.code) || ''; if (c.includes('popup-closed') || c.includes('cancelled')) return ''; if (c.includes('popup-blocked')) return t('c_popup'); return cloudErr(e); }
}
const cloudGoogle = () => cloudOAuth('google');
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
  const sh = openSheet(t('signin'), `<div class="card"><input type="email" id="se" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc((S.account || {}).email || '')}" placeholder="${t('email')}"><input type="password" id="sp" autocomplete="current-password" placeholder="${t('password')}" style="margin-top:8px"></div><div class="muted small center" id="serr" style="color:var(--red)"></div><button class="btn primary" id="sok">${t('signin')}</button>${googleBtn('sgl')}<button id="sforgot" style="display:block;width:100%;background:none;border:0;color:var(--accent);font:inherit;padding:14px 0 4px;cursor:pointer">${t('forgot')}</button>`);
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
