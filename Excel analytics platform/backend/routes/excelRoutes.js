import express from "express";
import authenticate from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";
import {
  uploadExcel,
  getExcelData,
  getUploadHistory,
} from "../controllers/excelController.js";

const router = express.Router();

// Upload Excel
router.post("/upload", authenticate, upload.single("file"), uploadExcel);

// Get latest Excel data
router.get("/data", authenticate, getExcelData);

// Upload history
router.get("/history", authenticate, getUploadHistory);

export default router;