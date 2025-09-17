import express from "express";
import {
  createShipment,
  getShipment,
  getShipments,
  getShipmentsByDistance,
  updateShipmentStatus,
} from "../controllers/shipmentController.js";
import { authenticateUser, authorizeRoles } from "../middleware/auth.js";
import {
  validateShipment,
  validateShipmentStatus,
} from "../middleware/validation.js";

const router = express.Router();

router.use(authenticateUser);

router.post("/", authorizeRoles("shipper"), validateShipment, createShipment);
router.get("/", getShipments);
router.get("/distance", authorizeRoles("admin"), getShipmentsByDistance);
router.get("/:id", getShipment);
router.patch(
  "/:id/status",
  authorizeRoles("carrier"),
  validateShipmentStatus,
  updateShipmentStatus
);

export default router;
