// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDrOK9Jv3UDZ34OrrWrMj82aEyx3eFJxHU",
  authDomain: "excel-analytics-827fd.firebaseapp.com",
  projectId: "excel-analytics-827fd",
  storageBucket: "excel-analytics-827fd.firebasestorage.app",
  messagingSenderId: "535376185973",
  appId: "1:535376185973:web:2c645a2309da834441863c",
  measurementId: "G-2RX8434MTQ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;