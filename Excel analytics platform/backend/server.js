import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./firebaseAdmin.js";
import authenticate from "./middlewares/authMiddleware.js";

dotenv.config();

const app = express();

/* ========================
   MIDDLEWARE
======================== */

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
}));

app.use(express.json());

/* ========================
   HEALTH CHECK
======================== */

app.get("/", (req, res) => {
  res.status(200).json({
    message: "🔥 Excel Analytics API Running with Firebase",
  });
});

/* ========================
   FIREBASE CONNECTION TEST
======================== */

app.get("/test-firebase", async (req, res) => {
  try {
    await db.collection("test").add({
      message: "Firebase is working 🚀",
      createdAt: new Date(),
    });

    res.status(200).send("✅ Firebase connected successfully");
  } catch (error) {
    console.error("Firebase Error:", error);
    res.status(500).send("❌ Firebase connection failed");
  }
});

/* ========================
   AUTH TEST ROUTE
======================== */

app.get("/test-auth", authenticate, (req, res) => {
  res.status(200).json({
    message: "✅ User authenticated successfully",
    firebaseUser: req.user,
  });
});

/* ========================
   ROUTES
======================== */

import chartRoutes from "./routes/chartRoutes.js";
import excelRoutes from "./routes/excelRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

app.use("/api/charts", chartRoutes);
app.use("/api/excel", excelRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

/* ========================
   404 HANDLER
======================== */

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

/* ========================
   GLOBAL ERROR HANDLER
======================== */

app.use((err, req, res, next) => {
  console.error("Server Error:", err.stack);
  res.status(500).json({
    message: err.message || "Internal Server Error",
  });
});

/* ========================
   START SERVER
======================== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});