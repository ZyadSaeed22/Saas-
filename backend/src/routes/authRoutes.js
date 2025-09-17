import express from "express";
import {
  getCurrentUser,
  login,
  register,
  registerAdmin,
} from "../controllers/authController.js";
import { authenticateUser } from "../middleware/auth.js";
import {
  validateLogin,
  validateRegister,
  validateRegisterAdmin,
} from "../middleware/validation.js";

const router = express.Router();

router.post("/register", validateRegister, register);
router.post("/register-admin", validateRegisterAdmin, registerAdmin);
router.post("/login", validateLogin, login);
router.get("/me", authenticateUser, getCurrentUser);

export default router;
