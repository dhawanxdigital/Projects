import express from "express";
import authenticate from "../middlewares/authMiddleware.js";
import { createUserProfile, getUserProfile } from "../controllers/userController.js";

const router = express.Router();

// Create profile after login
router.post("/create-profile", authenticate, createUserProfile);

// Get profile
router.get("/profile", authenticate, getUserProfile);

export default router;