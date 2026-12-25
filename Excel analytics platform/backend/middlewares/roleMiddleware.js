import { db } from "../firebaseAdmin.js";

export const isAdmin = async (req, res, next) => {
  try {
    const doc = await db.collection("users").doc(req.user.uid).get();

    if (!doc.exists) {
      return res.status(403).json({ message: "User not found" });
    }

    const userData = doc.data();

    if (userData.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Role verification failed" });
  }
};