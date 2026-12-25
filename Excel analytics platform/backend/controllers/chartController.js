import { db } from "../firebaseAdmin.js";
import { Timestamp } from "firebase-admin/firestore";

export const saveChart = async (req, res) => {
  try {
    const { chartType, xAxis, yAxis, selectedColumns } = req.body;

    await db.collection("charts").add({
      userId: req.user.uid,
      chartType,
      xAxis,
      yAxis,
      selectedColumns: selectedColumns || [],
      createdAt: Timestamp.now(),   // ✅ FIXED
    });

    res.status(201).json({ message: "Chart saved successfully" });
  } catch (error) {
    console.error("Save Chart Error:", error);
    res.status(500).json({ message: "Error saving chart" });
  }
};

/* ============================
   GET CHART HISTORY
============================ */
export const getChartHistory = async (req, res) => {
  try {
    const snapshot = await db
      .collection("charts")
      .where("userId", "==", req.user.uid)
      .get();   // ❌ removed orderBy to avoid index error

    const charts = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Manual sort in JS instead (safe way)
    charts.sort((a, b) => {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    res.status(200).json({ history: charts });
  } catch (error) {
    console.error("Fetch Chart Error:", error);
    res.status(500).json({ message: "Error fetching charts" });
  }
};