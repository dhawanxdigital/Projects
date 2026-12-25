import { db } from "../firebaseAdmin.js";

const isAdmin = async (req, res, next) => {
  try {
    const userDoc = await db
      .collection("users")
      .doc(req.user.uid)
      .get();

    if (!userDoc.exists || userDoc.data().role !== "admin") {
      return res.status(403).json({ message: "Admin only access" });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Admin check failed" });
  }
};

export default isAdmin;