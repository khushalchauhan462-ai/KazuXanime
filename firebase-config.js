// Import Firebase via CDN for browser compatibility
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase, ref, get, child } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCzs8jY7IiU_XpSNv_Jc4oZIpoigp1_1SI",
  authDomain: "kazuxanime.firebaseapp.com",
  databaseURL: "https://kazuxanime-default-rtdb.firebaseio.com",
  projectId: "kazuxanime",
  storageBucket: "kazuxanime.firebasestorage.app",
  messagingSenderId: "369888193534",
  appId: "1:369888193534:web:02c563f03e58089955eeaf",
  measurementId: "G-BD0L3FF0H0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup, onAuthStateChanged, signOut, db, ref, get, child };