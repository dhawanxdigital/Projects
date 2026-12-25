import admin from "../firebaseAdmin.js";
import { db } from "../firebaseAdmin.js";

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);

    // Attach Firebase user
    req.user = decodedToken;

    // Ensure user profile exists in Firestore
    const userRef = db.collection("users").doc(decodedToken.uid);
    const doc = await userRef.get();

    if (!doc.exists) {
      await userRef.set({
        email: decodedToken.email,
        role: "user",
        createdAt: new Date(),
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default authenticate;