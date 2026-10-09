// src/firebase.js
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvxvPG4_09oL7eNjT1qjBYn4TyzeqJOHk",
  authDomain: "web-profil-c18fb.firebaseapp.com",
  projectId: "web-profil-c18fb",
  storageBucket: "web-profil-c18fb.firebasestorage.app",
  messagingSenderId: "578715563533",
  appId: "1:578715563533:web:3604ab207d4fff1ebb0744"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// EXPORT INI YANG PENTING (Jangan diubah namanya)
export const db = getFirestore(app)
export const auth = getAuth(app)   