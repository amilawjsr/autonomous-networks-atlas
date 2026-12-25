// The only file that talks to Firebase. Loaded when somebody signs in, so visitors without an account never contact it.
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver as resolver, GoogleAuthProvider, OAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, getRedirectResult, reauthenticateWithPopup, reauthenticateWithRedirect, signOut, deleteUser } from 'firebase/auth';
import { initializeFirestore, doc, runTransaction, deleteDoc, serverTimestamp } from 'firebase/firestore/lite';
const LIMIT = 900000; // Firestore keeps at most 1 MB in one record
export function connect({ apiKey, projectId, appId }) {
  // On the live address the sign-in helper has the same domain as the app. Safari blocks it otherwise.
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), app = initializeApp({ apiKey, projectId, appId, authDomain: local ? `${projectId}.firebaseapp.com` : location.host });
  const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] }), db = initializeFirestore(app, {}), at = uid => doc(db, 'users', uid);
  const make = id => { const p = id === 'google.com' ? new GoogleAuthProvider() : new OAuthProvider(id); if (id === 'apple.com') { p.addScope('email'); p.addScope('name'); } else p.setCustomParameters({ prompt: 'select_account' }); return p; };
  return { watch: f => onAuthStateChanged(auth, f), user: () => auth.currentUser,
    signIn: id => local ? signInWithPopup(auth, make(id), resolver) : signInWithRedirect(auth, make(id), resolver), returned: () => getRedirectResult(auth, resolver),
    again: () => { const p = make(auth.currentUser.providerData[0].providerId); return local ? reauthenticateWithPopup(auth.currentUser, p, resolver) : reauthenticateWithRedirect(auth.currentUser, p, resolver); },
    signOut: () => signOut(auth), fresh: () => Date.now() - Date.parse(auth.currentUser.metadata.lastSignInTime) < 4 * 60e3,
    remove: async () => { await deleteDoc(at(auth.currentUser.uid)); await deleteUser(auth.currentUser); },
    exchange: (uid, join) => runTransaction(db, async t => { const s = await t.get(at(uid)), out = join(s.exists() ? JSON.parse(s.data().progress) : null), progress = JSON.stringify(out); if (progress.length > LIMIT) throw Object.assign(new Error('too large'), { code: 'atlas/too-large' }); t.set(at(uid), { v: 1, progress, saved: serverTimestamp() }); return out; }) };
}
