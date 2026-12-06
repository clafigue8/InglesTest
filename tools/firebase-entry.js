// Punto de entrada del paquete de Firebase que usa el sitio.
// Se compila a js/vendor/firebase.js con: npm run build:firebase
export { initializeApp } from "firebase/app";
export {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signInWithPopup, GoogleAuthProvider, signOut, sendPasswordResetEmail, updateProfile,
  connectAuthEmulator, deleteUser,
} from "firebase/auth";
export {
  getFirestore, doc, getDoc, setDoc, addDoc, deleteDoc, collection, query, orderBy, limit,
  getDocs, serverTimestamp, connectFirestoreEmulator, writeBatch,
} from "firebase/firestore";
