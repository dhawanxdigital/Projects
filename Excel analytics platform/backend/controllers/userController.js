import { db } from "../firebaseAdmin.js";
import admin from "firebase-admin";

/* =====================================
   CREATE USER PROFILE (AFTER LOGIN)
===================================== */
export const createUserProfile = async (req, res) => {
  try {
    const { uid, email } = req.user;

    const userRef = db.collection("users").doc(uid);
    const doc = await userRef.get();

    if (!doc.exists) {
      await userRef.set({
        email,
        role: "user", // default role
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    return res.status(200).json({
      message: "User profile ready",
    });

  } catch (error) {
    console.error("Create Profile Error:", error.message);

    return res.status(500).json({
      message: "Error creating profile",
    });
  }
};

/* =====================================
   GET USER PROFILE
===================================== */
export const getUserProfile = async (req, res) => {
  try {
    const doc = await db.collection("users").doc(req.user.uid).get();

    if (!doc.exists) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      user: doc.data(),
    });

  } catch (error) {
    console.error("Fetch Profile Error:", error.message);

    return res.status(500).json({
      message: "Error fetching profile",
    });
  }
};