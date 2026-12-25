import { db } from "../firebaseAdmin.js";
import * as XLSX from "xlsx";

/* =========================
   Upload Excel File
========================= */
export const uploadExcel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet, { defval: "" });

    await db.collection("excelUploads").add({
      userId: req.user.uid,
      data,
      createdAt: new Date(),
    });

    res.status(200).json({ data });
  } catch (error) {
    console.error("Upload Excel Error:", error);
    res.status(500).json({ message: "Failed to upload Excel data" });
  }
};

/* =========================
   Get Latest Excel Data
========================= */
export const getExcelData = async (req, res) => {
  try {
    const snapshot = await db
      .collection("excelUploads")
      .where("userId", "==", req.user.uid)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return res.status(404).json({ message: "No Excel data found" });
    }

    const doc = snapshot.docs[0];

    res.status(200).json({
      data: doc.data().data,
    });
  } catch (error) {
    console.error("Fetch Excel Error:", error);
    res.status(500).json({ message: "Failed to fetch Excel data" });
  }
};

/* =========================
   Upload History
========================= */
export const getUploadHistory = async (req, res) => {
  try {
    const snapshot = await db
      .collection("excelUploads")
      .where("userId", "==", req.user.uid)
      .get();

    const history = snapshot.docs.map((doc) => ({
      id: doc.id,
      createdAt: doc.data().createdAt,
    }));

    res.status(200).json({ history });
  } catch (error) {
    console.error("History Fetch Error:", error);
    res.status(500).json({ message: "Failed to fetch upload history" });
  }
};