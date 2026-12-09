// Comprueba las reglas de seguridad de Firestore con los emuladores.
// Ejecuta primero: npm run emulators   (en otra terminal)  y luego: node tests/rules.test.mjs
import { initializeApp, deleteApp } from "firebase/app";
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword } from "firebase/auth";
import { setLogLevel, getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, addDoc, updateDoc, collection, getDocs, serverTimestamp } from "firebase/firestore";

const PROJECT = "demo-inglestest";
setLogLevel("silent");
let failed = 0;
function check(name, cond) { console.log(`${cond ? "OK " : "ERR"} ${name}`); if (!cond) failed++; }
async function denied(p) { try { await p; return false; } catch (e) { return e.code === "permission-denied"; } }

async function client(email) {
  const app = initializeApp({ apiKey: "demo-key", projectId: PROJECT }, email);
  const auth = getAuth(app); connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  const db = getFirestore(app); connectFirestoreEmulator(db, "127.0.0.1", 8080);
  const u = (await createUserWithEmailAndPassword(auth, email, "secreto123")).user;
  return { app, db, uid: u.uid };
}
const stamp = Date.now();
const a = await client(`a${stamp}@example.com`), b = await client(`b${stamp}@example.com`), adm = await client(`admin${stamp}@example.com`);
const profile = () => ({ email: "", name: "", lastActive: serverTimestamp(), summary: { en: { xp: 1 } } });
const progress = (st) => ({ stateJson: JSON.stringify(st), updatedAt: Date.now() });
const ev = (lang = "en") => ({ type: "test", detail: { level: "B1" }, lang, at: serverTimestamp() });

await setDoc(doc(a.db, "users", a.uid), profile());
await setDoc(doc(a.db, "users", a.uid, "progress", "en"), progress({ xp: 5 }));
await setDoc(doc(a.db, "users", a.uid, "progress", "fr"), progress({ xp: 2 }));
check("guarda el perfil y el progreso de cada idioma", (await getDoc(doc(a.db, "users", a.uid, "progress", "fr"))).exists());
check("no acepta un idioma inventado", await denied(setDoc(doc(a.db, "users", a.uid, "progress", "francais"), progress({}))));
check("no puede escribir en el progreso de otro", await denied(setDoc(doc(b.db, "users", a.uid, "progress", "en"), progress({ xp: 999 }))));
check("no puede leer el progreso de otro", await denied(getDoc(doc(b.db, "users", a.uid, "progress", "en"))));
check("no puede leer el perfil de otro", await denied(getDoc(doc(b.db, "users", a.uid))));
check("no acepta campos extra en el perfil", await denied(setDoc(doc(a.db, "users", a.uid), { ...profile(), admin: true })));
check("no acepta una fecha de actividad inventada", await denied(setDoc(doc(a.db, "users", a.uid), { ...profile(), lastActive: new Date(2000, 1, 1) })));

await addDoc(collection(a.db, "users", a.uid, "events"), ev());
await addDoc(collection(a.db, "users", a.uid, "events"), ev("fr"));
check("registra su actividad en cada idioma", (await getDocs(collection(a.db, "users", a.uid, "events"))).size === 2);
const one = (await getDocs(collection(a.db, "users", a.uid, "events"))).docs[0];
check("no puede modificar el registro", await denied(updateDoc(one.ref, { type: "otro" })));
check("no puede escribir actividad de otro", await denied(addDoc(collection(b.db, "users", a.uid, "events"), ev())));
check("no puede leer la actividad de otro", await denied(getDocs(collection(b.db, "users", a.uid, "events"))));
check("nadie se hace administrador a sí mismo", await denied(setDoc(doc(b.db, "admins", b.uid), { ok: true })));
check("sin ser admin no lista usuarios", await denied(getDocs(collection(b.db, "users"))));

// Crear el administrador como lo haría el dueño desde la consola (cabecera de propietario del emulador).
await fetch(`http://127.0.0.1:8080/v1/projects/${PROJECT}/databases/(default)/documents/admins?documentId=${adm.uid}`, {
  method: "POST", headers: { Authorization: "Bearer owner", "Content-Type": "application/json" }, body: JSON.stringify({ fields: { note: { stringValue: "admin" } } }),
});
check("el admin lista usuarios", (await getDocs(collection(adm.db, "users"))).size >= 1);
check("el admin lee el progreso y la actividad", (await getDoc(doc(adm.db, "users", a.uid, "progress", "en"))).exists() && (await getDocs(collection(adm.db, "users", a.uid, "events"))).size === 2);
check("el admin no modifica el progreso ajeno", await denied(setDoc(doc(adm.db, "users", a.uid, "progress", "en"), progress({ xp: 0 }))));

await Promise.all([a, b, adm].map((c) => deleteApp(c.app)));
process.exit(failed ? 1 : 0);
