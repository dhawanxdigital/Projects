import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { auth } from "../firebase/config";
import { createUserInDB, getUser } from "./firestore";

// 🔥 Signup
export const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);

    // 🔥 AUTO ADMIN LOGIC
    const role = email === "admin@gmail.com" ? "admin" : "user";

    await createUserInDB(res.user.uid, {
      name,
      email,
      role,
      plan: "free",
      createdAt: new Date(),
    });

    return res.user;

  } catch (error) {
    if (error.code === "auth/email-already-in-use") {
      throw new Error("Email already in use");
    }

    if (error.code === "auth/weak-password") {
      throw new Error("Password should be at least 6 characters");
    }

    throw new Error("Signup failed");
  }
};

// 🔥 Login
export const login = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    return res.user;

  } catch (error) {

    if (error.code === "auth/user-not-found") {
      throw new Error("User not found. Please signup first.");
    }

    if (error.code === "auth/wrong-password") {
      throw new Error("Wrong password.");
    }

    if (error.code === "auth/invalid-email") {
      throw new Error("Invalid email.");
    }

    if (error.code === "auth/invalid-credential") {
      throw new Error("Email or password is incorrect.");
    }

    throw new Error("Login failed.");
  }
};

// 🔥 Google Login
export const googleLogin = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(auth, provider);

    // 🔥 CHECK IF USER ALREADY EXISTS
    const existingUser = await getUser(res.user.uid);

    if (!existingUser) {
      await createUserInDB(res.user.uid, {
        name: res.user.displayName,
        email: res.user.email,
        role: "user",
        plan: "free",
        createdAt: new Date(),
      });
    }

    return res.user;

  } catch (error) {
    throw new Error("Google login failed");
  }
};

// 🔥 Logout
export const logoutUser = async () => {
  await signOut(auth);
};