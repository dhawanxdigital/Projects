import express from "express";
import authenticate from "../middlewares/authMiddleware.js";
import isAdmin from "../middlewares/adminMiddleware.js";
import {
  getAllUsers,
  getAllUploads,
  getAllCharts,
  getAdminOverview
} from "../controllers/adminController.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| 👑 ADMIN ROUTES
|--------------------------------------------------------------------------
*/

router.get("/users", authenticate, isAdmin, getAllUsers);

router.get("/uploads", authenticate, isAdmin, getAllUploads);

router.get("/charts", authenticate, isAdmin, getAllCharts);

/* 🔥 One API to get everything */
router.get("/overview", authenticate, isAdmin, getAdminOverview);

export default router;