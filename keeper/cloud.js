/* ล็อกอินและเซฟบนคลาวด์ (Firebase) รหัสผ่านส่งตรงไปที่ Firebase เกมไม่เก็บและไม่เห็นย้อนหลัง
   ชื่อผู้ใช้เก็บเป็นอีเมลภายใน <ชื่อ>@subsakana.netlify.app เพราะ Firebase ต้องใช้อีเมล ไม่มีการส่งเมลจริง */
import config from './config.js';
const HOST = '@subsakana.netlify.app', emu = new URLSearchParams(location.search).get('emu');
export const enabled = !!config.apiKey || !!(emu && location.hostname === '127.0.0.1');
let F, auth, db, me = null, wait = null; const subs = [];
const ERR = { 'auth/email-already-in-use': 'eTaken', 'auth/invalid-credential': 'eWrong', 'auth/wrong-password': 'eWrong', 'auth/user-not-found': 'eWrong', 'auth/invalid-email': 'eUser', 'auth/weak-password': 'ePass', 'auth/password-does-not-meet-requirements': 'ePass', 'auth/too-many-requests': 'eMany', 'auth/network-request-failed': 'eNet', 'auth/popup-closed-by-user': 'ePopup', 'auth/popup-blocked': 'ePopup', 'auth/cancelled-popup-request': 'ePopup', 'auth/credential-already-in-use': 'eUsedG', 'auth/requires-recent-login': 'eAgain' };
const tidy = async p => { try { return await p; } catch (e) { console.warn(e.code ?? e); throw ERR[e.code] ?? 'eAny'; } };
const who = u => u && { uid: u.uid, name: u.email?.endsWith(HOST) ? u.email.slice(0, -HOST.length) : u.displayName || u.email?.split('@')[0] || 'Google', google: u.providerData.some(p => p.providerId === 'google.com') };
export async function init(onUser) {
  if (!enabled) return; F = await import('./firebase.js');
  const app = F.initializeApp(config.apiKey ? config : { apiKey: 'demo', projectId: 'demo-keeper', authDomain: 'localhost' }); auth = F.getAuth(app); db = F.getFirestore(app);
  if (emu) { F.connectAuthEmulator(auth, 'http://127.0.0.1:' + emu, { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8089); }
  F.onAuthStateChanged(auth, u => { me = u; onUser(who(u)); });
}
const mail = n => { n = n.trim().toLowerCase(); if (!/^[a-z0-9_]{3,16}$/.test(n)) throw 'eUser'; return n + HOST; };
export const signup = async (n, p) => { const m = mail(n); if (p.length < 8) throw 'ePass'; await tidy(F.createUserWithEmailAndPassword(auth, m, p)); };
export const login = async (n, p) => { await tidy(F.signInWithEmailAndPassword(auth, mail(n), p)); };
export const google = () => tidy(F.signInWithPopup(auth, new F.GoogleAuthProvider()));
export const link = async () => { const r = await tidy(F.linkWithPopup(auth.currentUser, new F.GoogleAuthProvider())); return who(r.user); };
export const logout = () => tidy(F.signOut(auth));
export const remove = () => tidy((async () => { const u = auth.currentUser, last = Date.parse(u.metadata.lastSignInTime); if (Date.now() - last > 4 * 60e3) throw { code: 'auth/requires-recent-login' }; await F.deleteDoc(F.doc(db, 'players', u.uid)); await F.deleteUser(u); })());
export const pull = async uid => { const d = await tidy(F.getDoc(F.doc(db, 'players', uid))); return d.exists() ? JSON.parse(d.data().save) : null; };
export const push = (uid, save) => tidy(F.setDoc(F.doc(db, 'players', uid), { save: JSON.stringify(save), updated: F.serverTimestamp() }));
