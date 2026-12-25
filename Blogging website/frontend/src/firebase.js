// 🔥 Firebase Core
import { initializeApp } from "firebase/app";

// 🔐 Auth
import { getAuth } from "firebase/auth";

// 📦 Firestore
import { getFirestore } from "firebase/firestore";



// 🔑 Your Config
const firebaseConfig = {
  apiKey: "AIzaSyA42i7rTi308CcKu85ZUSK0pJOPOM8gdAo",
  authDomain: "blogging-platform-16.firebaseapp.com",
  projectId: "blogging-platform-16",
  storageBucket: "blogging-platform-16.firebasestorage.app",
  messagingSenderId: "95257827979",
  appId: "1:95257827979:web:408a49af30b383503fd28e",
  measurementId: "G-M7DVBLWKPZ"
};

// 🚀 Initialize App
const app = initializeApp(firebaseConfig);

// 🔐 Auth instance
export const auth = getAuth(app);

// 📦 Firestore instance
export const db = getFirestore(app);



export default app;