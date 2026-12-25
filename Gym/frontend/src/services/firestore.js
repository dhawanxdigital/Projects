import { db } from "../firebase/config";
import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  updateDoc,
  addDoc
} from "firebase/firestore";

// 🔥 Create User
export const createUserInDB = async (uid, data) => {
  const ref = doc(db, "users", uid);
  await setDoc(ref, data, { merge: true });
};

// 🔥 Get single user (SAFE + DEBUG)
export const getUser = async (uid) => {
  try {
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      return snap.data();
    } else {
      console.log("No user found in Firestore");
      return null;
    }
  } catch (err) {
    console.log("Firestore error:", err);
    return null;
  }
};

// 🔥 Get all users (Admin)
export const getAllUsers = async () => {
  const querySnapshot = await getDocs(collection(db, "users"));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// 🔥 Add user
export const addUser = async (uid, data) => {
  await setDoc(doc(db, "users", uid), data);
};

export const updateUserPlan = async (uid, plan) => {
  const ref = doc(db, "users", uid);
  await updateDoc(ref, { plan });
};

// 🔥 SAVE CONTACT MESSAGE
export const saveMessage = async (data) => {
  const ref = collection(db, "messages");
  await addDoc(ref, {
    ...data,
    createdAt: new Date(),
  });
};

// 🔥 GET ALL MESSAGES (ADMIN)
export const getMessages = async () => {
  const snapshot = await getDocs(collection(db, "messages"));

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};