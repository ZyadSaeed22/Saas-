import Joi from "joi";
import { BadRequestError } from "../errors/index.js";

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");
      throw new BadRequestError(errorMessage);
    }

    next();
  };
};

const registerSchema = Joi.object({
  name: Joi.string().required().max(50).trim(),
  email: Joi.string().email().required().trim(),
  password: Joi.string().required().min(6),
  role: Joi.string().valid("shipper", "carrier").required(),
  phone: Joi.string().trim(),
  company: Joi.string().trim(),
});

const registerAdminSchema = Joi.object({
  name: Joi.string().required().max(50).trim(),
  email: Joi.string().email().required().trim(),
  password: Joi.string().required().min(6),
  adminSecret: Joi.string().required(),
  phone: Joi.string().trim(),
  company: Joi.string().trim(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().trim(),
  password: Joi.string().required(),
});

const coordinatesSchema = Joi.object({
  type: Joi.string().valid("Point").required(),
  coordinates: Joi.array().items(Joi.number()).length(2).required(),
});

const locationSchema = Joi.object({
  coordinates: coordinatesSchema.required(),
  address: Joi.string().required().trim(),
});

const shipmentSchema = Joi.object({
  shipperName: Joi.string().required().trim(),
  pickupLocation: locationSchema.required(),
  deliveryLocation: locationSchema.required(),
  cargoType: Joi.string().required().trim(),
  weight: Joi.number().min(0),
  dimensions: Joi.object({
    length: Joi.number(),
    width: Joi.number(),
    height: Joi.number(),
  }),
  notes: Joi.string().trim(),
  price: Joi.number().min(0),
  estimatedDeliveryDate: Joi.date().iso(),
});

const shipmentStatusSchema = Joi.object({
  status: Joi.string()
    .valid("Pending", "In Transit", "Delivered", "Cancelled")
    .required(),
  currentLocation: coordinatesSchema,
});

export const validateRegister = validate(registerSchema);
export const validateRegisterAdmin = validate(registerAdminSchema);
export const validateLogin = validate(loginSchema);
export const validateShipment = validate(shipmentSchema);
export const validateShipmentStatus = validate(shipmentStatusSchema);
