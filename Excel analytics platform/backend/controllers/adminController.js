import { db } from "../firebaseAdmin.js";

/* ===============================
   👥 GET ALL USERS
================================ */
export const getAllUsers = async (req, res) => {
  try {
    const snapshot = await db.collection("users").get();

    const users = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({ users });
  } catch (error) {
    console.error("Admin Users Error:", error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};


/* ===============================
   📁 GET ALL UPLOADS
================================ */
export const getAllUploads = async (req, res) => {
  try {
    const snapshot = await db.collection("excelUploads").get();

    const uploads = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({ uploads });
  } catch (error) {
    console.error("Admin Upload Error:", error);
    res.status(500).json({ message: "Failed to fetch uploads" });
  }
};


/* ===============================
   📊 GET ALL CHARTS
================================ */
export const getAllCharts = async (req, res) => {
  try {
    const snapshot = await db.collection("charts").get();

    const charts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({ charts });
  } catch (error) {
    console.error("Admin Chart Error:", error);
    res.status(500).json({ message: "Failed to fetch charts" });
  }
};


/* ===============================
   🔥 ADMIN OVERVIEW (ALL IN ONE)
================================ */
export const getAdminOverview = async (req, res) => {
  try {
    const usersSnapshot = await db.collection("users").get();
    const uploadsSnapshot = await db.collection("excelUploads").get();
    const chartsSnapshot = await db.collection("charts").get();

    const users = usersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    const uploads = uploadsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    const charts = chartsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({
      totalUsers: users.length,
      totalUploads: uploads.length,
      totalCharts: charts.length,
      users,
      uploads,
      charts,
    });

  } catch (error) {
    console.error("Admin Overview Error:", error);
    res.status(500).json({ message: "Failed to fetch overview" });
  }
};