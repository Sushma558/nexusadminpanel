// Firebase initialization for Admin Panel
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBFuGTAtZCb8U-Ze4YQKJTuwKr4wjcabcs",
  authDomain: "nexuspro-52291.firebaseapp.com",
  projectId: "nexuspro-52291",
  // Use the actual Firebase Storage bucket name
  storageBucket: "nexuspro-52291.firebasestorage.app",
  messagingSenderId: "773770038799",
  appId: "1:773770038799:web:5ed972cefabfbd443bdd7a",
  measurementId: "G-RLC4BYWZXQ"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)
const storage = getStorage(app)

export { app, auth, db, storage, firebaseConfig }
