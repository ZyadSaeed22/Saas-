import {
  BadRequestError,
  ForbiddenError,
  NotFoundError,
} from "../errors/index.js";
import Shipment from "../models/Shipment.js";

export const createShipment = async (req, res) => {
  const {
    shipperName,
    pickupLocation,
    deliveryLocation,
    cargoType,
    weight,
    dimensions,
    notes,
    price,
    estimatedDeliveryDate,
  } = req.body;

  req.body.shipper = req.user.userId;

  if (!shipperName || !pickupLocation || !deliveryLocation || !cargoType) {
    throw new BadRequestError("Please provide all required shipment details");
  }

  if (
    !pickupLocation.coordinates ||
    !pickupLocation.address ||
    !deliveryLocation.coordinates ||
    !deliveryLocation.address
  ) {
    throw new BadRequestError(
      "Location must include coordinates (lat/lng) and address"
    );
  }

  const shipment = await Shipment.create(req.body);

  req.socketHandlers.emitShipmentCreated(shipment);

  res.status(201).json({ shipment });
};

export const getShipments = async (req, res) => {
  const { status } = req.query;
  const queryObject = {};

  if (status) {
    queryObject.status = status;
  }

  if (req.user.role === "shipper") {
    queryObject.shipper = req.user.userId;
  } else if (req.user.role === "carrier") {
    if (!status) {
      queryObject.$or = [{ status: "Pending" }, { carrier: req.user.userId }];
    }
  }

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const shipments = await Shipment.find(queryObject)
    .sort("-createdAt")
    .skip(skip)
    .limit(limit)
    .populate({
      path: "shipper",
      select: "name email company",
    })
    .populate({
      path: "carrier",
      select: "name email company",
    });

  const totalShipments = await Shipment.countDocuments(queryObject);
  const numOfPages = Math.ceil(totalShipments / limit);

  res.status(200).json({
    shipments,
    count: shipments.length,
    totalShipments,
    numOfPages,
  });
};

export const getShipment = async (req, res) => {
  const { id: shipmentId } = req.params;

  const shipment = await Shipment.findOne({ _id: shipmentId })
    .populate({
      path: "shipper",
      select: "name email company",
    })
    .populate({
      path: "carrier",
      select: "name email company",
    });

  if (!shipment) {
    throw new NotFoundError(`No shipment found with id ${shipmentId}`);
  }

  if (
    req.user.role === "shipper" &&
    shipment.shipper._id.toString() !== req.user.userId
  ) {
    throw new ForbiddenError("Not authorized to access this shipment");
  }

  if (
    req.user.role === "carrier" &&
    shipment.status !== "Pending" &&
    (!shipment.carrier || shipment.carrier._id.toString() !== req.user.userId)
  ) {
    throw new ForbiddenError("Not authorized to access this shipment");
  }

  res.status(200).json({ shipment });
};

export const updateShipmentStatus = async (req, res) => {
  const { id: shipmentId } = req.params;
  const { status, currentLocation } = req.body;

  const validStatuses = ["Pending", "In Transit", "Delivered", "Cancelled"];
  if (!status || !validStatuses.includes(status)) {
    throw new BadRequestError(
      `Status must be one of: ${validStatuses.join(", ")}`
    );
  }

  const shipment = await Shipment.findOne({ _id: shipmentId });

  if (!shipment) {
    throw new NotFoundError(`No shipment found with id ${shipmentId}`);
  }

  if (shipment.status === "Delivered" || shipment.status === "Cancelled") {
    throw new BadRequestError(
      `Cannot update shipment with status: ${shipment.status}`
    );
  }

  if (shipment.status === "Pending" && status === "In Transit") {
    shipment.carrier = req.user.userId;
  }

  if (shipment.carrier && shipment.carrier.toString() !== req.user.userId) {
    throw new ForbiddenError("Not authorized to update this shipment");
  }

  shipment.status = status;

  if (currentLocation) {
    shipment.currentLocation = currentLocation;
  }

  await shipment.save();

  req.socketHandlers.emitShipmentStatusUpdated(shipment);

  res.status(200).json({ shipment });
};

export const getShipmentsByDistance = async (req, res) => {
  const { longitude, latitude, distance = 100 } = req.query;

  if (!longitude || !latitude) {
    throw new BadRequestError("Please provide longitude and latitude");
  }
  const radius = distance / 6378.1;

  const shipments = await Shipment.find({
    "pickupLocation.coordinates": {
      $geoWithin: { $centerSphere: [[longitude, latitude], radius] },
    },
  });

  res.status(200).json({
    count: shipments.length,
    shipments,
  });
};
