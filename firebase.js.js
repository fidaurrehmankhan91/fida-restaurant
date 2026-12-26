import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore, collection, addDoc, doc, getDoc, setDoc, updateDoc, onSnapshot, query, orderBy, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Firebase console se apna config yahan paste karein
const firebaseConfig = {
  apiKey: "PASTE_HERE",
  authDomain: "PASTE_HERE",
  projectId: "PASTE_HERE",
  appId: "PASTE_HERE"
};

export const ready = firebaseConfig.apiKey !== "PASTE_HERE";
const app = ready ? initializeApp(firebaseConfig) : null;
const db = ready ? getFirestore(app) : null;
const auth = ready ? getAuth(app) : null;

// Menu aik document mein text (JSON) ki shakal mein rehta hai
export async function getMenu() {
  const snap = await getDoc(doc(db, "settings", "menu"));
  return snap.exists() ? JSON.parse(snap.data().list) : null;
}
export const saveMenu = list => setDoc(doc(db, "settings", "menu"), { list: JSON.stringify(list) });
export const sendOrder = order => addDoc(collection(db, "orders"), { ...order, created: serverTimestamp() });

export const login = (email, pass) => signInWithEmailAndPassword(auth, email, pass);
export const logout = () => signOut(auth);
export const watchUser = fn => onAuthStateChanged(auth, fn);
// Naya order aate hi dashboard khud update hota hai
export const watchOrders = (fn, fail) => onSnapshot(query(collection(db, "orders"), orderBy("created", "desc")),
  s => fn(s.docs.map(d => ({ id: d.id, ...d.data() }))), fail);
export const setStatus = (id, status) => updateDoc(doc(db, "orders", id), { status });
