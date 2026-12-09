// Cuentas y sincronización con Firebase (Auth + Firestore).
// Firebase se carga solo si hay configuración, así el sitio funciona igual sin cuentas.
import { firebaseConfig } from "./firebase-config.js";

// Para probar en local con los emuladores: http://localhost:8000/?emu=1
const EMU = typeof location !== "undefined" && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]emu=1\b/.test(location.search);
const CONFIG = EMU ? { apiKey: "demo-key", authDomain: "localhost", projectId: "demo-inglestest" } : firebaseConfig;

export const enabled = !!CONFIG;
let F = null, auth = null, db = null, user = null;

export async function init(onUser) {
  if (!enabled) return;
  F = await import("./vendor/firebase.js");
  const app = F.initializeApp(CONFIG);
  auth = F.getAuth(app);
  db = F.getFirestore(app);
  if (EMU) {
    F.connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    F.connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  F.onAuthStateChanged(auth, (u) => { user = u; onUser(u); });
}

export function currentUser() { return user; }

/* ---------- Acceso ---------- */
export async function signUp(email, pass, name) {
  const c = await F.createUserWithEmailAndPassword(auth, email, pass);
  if (name) await F.updateProfile(c.user, { displayName: name });
  return c.user;
}
export async function signIn(email, pass) { return (await F.signInWithEmailAndPassword(auth, email, pass)).user; }
export async function signInGoogle() { return (await F.signInWithPopup(auth, new F.GoogleAuthProvider())).user; }
export async function resetPassword(email) { await F.sendPasswordResetEmail(auth, email); }
export async function signOut() { await F.signOut(auth); }

/** Mensaje en español para los errores de Firebase Auth. */
export function authError(e) {
  const c = (e && e.code) || "";
  const m = {
    "auth/invalid-email": "El email no es válido.",
    "auth/missing-password": "Escribe la contraseña.",
    "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
    "auth/email-already-in-use": "Ya hay una cuenta con ese email. Inicia sesión.",
    "auth/invalid-credential": "Email o contraseña incorrectos.",
    "auth/wrong-password": "Email o contraseña incorrectos.",
    "auth/user-not-found": "No hay ninguna cuenta con ese email.",
    "auth/too-many-requests": "Demasiados intentos. Espera unos minutos.",
    "auth/popup-closed-by-user": "Cerraste la ventana de Google antes de terminar.",
    "auth/popup-blocked": "El navegador bloqueó la ventana de Google. Permite las ventanas emergentes.",
    "auth/unauthorized-domain": "Este dominio no está autorizado en Firebase (Authentication → Settings → Authorized domains).",
    "auth/operation-not-allowed": "Este método de acceso no está activado en Firebase.",
    "auth/network-request-failed": "Sin conexión. Revisa tu internet.",
    "auth/requires-recent-login": "Por seguridad, cierra sesión, vuelve a entrar y repite la acción.",
  };
  return m[c] || "No se pudo completar: " + (c || (e && e.message) || "error desconocido");
}

/* ---------- Progreso ---------- */
// users/{uid}:                 { email, name, lastActive, summary: { en: {...}, fr: {...} } }
// users/{uid}/progress/{lang}: { stateJson, updatedAt }   (un documento por idioma)
// users/{uid}/events/{id}:     { type, detail, at, lang }
export async function loadState(lang) {
  const s = await F.getDoc(F.doc(db, "users", user.uid, "progress", lang));
  if (!s.exists()) return null;
  const d = s.data();
  let state = null;
  try { state = d.stateJson ? JSON.parse(d.stateJson) : null; } catch { state = null; }
  return { state, updatedAt: d.updatedAt || 0 };
}
export async function saveState(lang, state, summary) {
  const batch = F.writeBatch(db);
  batch.set(F.doc(db, "users", user.uid, "progress", lang), { stateJson: JSON.stringify(state), updatedAt: state.updatedAt || Date.now() });
  batch.set(F.doc(db, "users", user.uid), {
    email: user.email || "", name: user.displayName || "", lastActive: F.serverTimestamp(), summary: { [lang]: summary },
  }, { merge: true });
  await batch.commit();
}

/* ---------- Registro de actividad ---------- */
export function track(type, detail, lang) {
  if (!user || !db) return;
  F.addDoc(F.collection(db, "users", user.uid, "events"), { type, detail: detail || {}, lang: lang || "en", at: F.serverTimestamp() })
    .catch(() => { /* sin conexión: no bloquea al estudiante */ });
}

/** Borra la cuenta y todos sus datos en la nube. */
export async function deleteAccount() {
  const refs = [];
  for (const sub of ["events", "progress"]) (await F.getDocs(F.collection(db, "users", user.uid, sub))).docs.forEach((d) => refs.push(d.ref));
  refs.push(F.doc(db, "users", user.uid));
  for (let k = 0; k < refs.length; k += 400) {
    const batch = F.writeBatch(db);
    refs.slice(k, k + 400).forEach((r) => batch.delete(r));
    await batch.commit();
  }
  await F.deleteUser(user);
}

/* ---------- Administración ---------- */
// Un usuario es administrador si existe admins/{uid} (se crea a mano en la consola de Firebase).
export async function isAdmin() {
  if (!user) return false;
  try { return (await F.getDoc(F.doc(db, "admins", user.uid))).exists(); } catch { return false; }
}
export async function listUsers(max = 300) {
  const q = F.query(F.collection(db, "users"), F.orderBy("lastActive", "desc"), F.limit(max));
  return (await F.getDocs(q)).docs.map((d) => {
    const x = d.data();
    return { uid: d.id, email: x.email, name: x.name, summary: x.summary || {}, lastActive: x.lastActive ? x.lastActive.toDate() : null };
  });
}
export async function listEvents(uid, max = 200) {
  const q = F.query(F.collection(db, "users", uid, "events"), F.orderBy("at", "desc"), F.limit(max));
  return (await F.getDocs(q)).docs.map((d) => { const x = d.data(); return { type: x.type, detail: x.detail || {}, lang: x.lang || "en", at: x.at ? x.at.toDate() : null }; });
}
