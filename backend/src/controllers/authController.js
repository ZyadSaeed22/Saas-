import {
  BadRequestError,
  ForbiddenError,
  UnauthenticatedError,
} from "../errors/index.js";
import User from "../models/User.js";

export const register = async (req, res) => {
  const { name, email, password, role, phone, company } = req.body;

  if (role === "admin") {
    throw new ForbiddenError("Cannot register as admin through this endpoint");
  }

  if (!["shipper", "carrier"].includes(role)) {
    throw new BadRequestError("Role must be either shipper or carrier");
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
    phone,
    company,
  });

  const token = user.createJWT();

  res.status(201).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  });
};

export const registerAdmin = async (req, res) => {
  const { name, email, password, adminSecret, phone, company } = req.body;

  if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET_KEY) {
    throw new ForbiddenError("Invalid admin secret key");
  }

  const user = await User.create({
    name,
    email,
    password,
    role: "admin",
    phone,
    company,
  });

  const token = user.createJWT();

  res.status(201).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new BadRequestError("Please provide email and password");
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new UnauthenticatedError("Invalid credentials");
  }

  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new UnauthenticatedError("Invalid credentials");
  }

  const token = user.createJWT();

  res.status(200).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  });
};

export const getCurrentUser = async (req, res) => {
  const user = await User.findOne({ _id: req.user.userId }).select("-password");

  res.status(200).json({ user });
};


