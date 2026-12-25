import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDJ95nWQZ-sEYcaF3ge2qhDySJwg-fEEDY",
  authDomain: "gym-website-c2259.firebaseapp.com",
  projectId: "gym-website-c2259",
  storageBucket: "gym-website-c2259.firebasestorage.app",
  messagingSenderId: "892193644489",
  appId: "1:892193644489:web:28483cfec84a89e5825218"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);