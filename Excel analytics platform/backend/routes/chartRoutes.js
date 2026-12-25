import express from "express";
import { getChartHistory, saveChart } from "../controllers/chartController.js";
import authenticate from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", authenticate, getChartHistory);
router.post("/save", authenticate, saveChart);

export default router;