import express from "express";
import { getStats, getMyShipments } from "../controllers/statsController.js";
import { authenticateUser } from "../middleware/auth.js";

const router = express.Router();

// GET /api/stats - returns totals and simple chart data
router.get("/", authenticateUser, getStats);
// GET /api/stats/my-shipments - returns shipments timeseries for current user
router.get("/my-shipments", authenticateUser, getMyShipments);

export default router;
