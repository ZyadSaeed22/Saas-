import mongoose from "mongoose";

const PointSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["Point"],
    default: "Point",
    required: true,
  },
  coordinates: {
    type: [Number], 
    required: true,
  },
});

const LocationSchema = new mongoose.Schema({
  coordinates: {
    type: PointSchema,
    required: true,
    index: "2dsphere", 
  },
  address: {
    type: String,
    required: true,
  },
});

const ShipmentSchema = new mongoose.Schema(
  {
    shipperName: {
      type: String,
      required: [true, "Please provide shipper name"],
      trim: true,
    },
    shipper: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    carrier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    pickupLocation: {
      type: LocationSchema,
      required: [true, "Please provide pickup location"],
    },
    deliveryLocation: {
      type: LocationSchema,
      required: [true, "Please provide delivery location"],
    },
    cargoType: {
      type: String,
      required: [true, "Please provide cargo type"],
      trim: true,
    },
    weight: {
      type: Number,
      min: [0, "Weight cannot be negative"],
    },
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
    },
    status: {
      type: String,
      enum: ["Pending", "In Transit", "Delivered", "Cancelled"],
      default: "Pending",
    },
    notes: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      min: [0, "Price cannot be negative"],
    },
    currentLocation: {
      type: PointSchema,
      index: "2dsphere",
    },
    estimatedDeliveryDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);


ShipmentSchema.index({ shipper: 1, status: 1 });

ShipmentSchema.virtual("distanceToDelivery").get(function () {
  if (!this.currentLocation || !this.deliveryLocation) return null;
  return "Distance calculation would be implemented here";
});

export default mongoose.model("Shipment", ShipmentSchema);
