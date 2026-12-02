// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB5m9lQXZ7C2-fRL_hiUmzaXnQpHF9kZ4U",
  authDomain: "chamasplit.firebaseapp.com",
  projectId: "chamasplit",
  storageBucket: "chamasplit.firebasestorage.app",
  messagingSenderId: "33492781562",
  appId: "1:33492781562:web:0495e8bac7063cd5863c43",
  measurementId: "G-Q32BCF6GT6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const appleProvider = new OAuthProvider("apple.com");