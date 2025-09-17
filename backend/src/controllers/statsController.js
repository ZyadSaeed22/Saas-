import Shipment from "../models/Shipment.js";
import User from "../models/User.js";

// Return totals and simple timeseries for last 7 days
export const getStats = async (req, res) => {
  // Totals
  const totalShipments = await Shipment.countDocuments({});
  const totalShippers = await User.countDocuments({ role: "shipper" });
  const totalCarriers = await User.countDocuments({ role: "carrier" });

  // Timeseries: shipments per day for last 7 days
  const days = 7;
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1));

  const shipmentsAgg = await Shipment.aggregate([
    {
      $match: {
        createdAt: { $gte: start },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // Map to full days array
  const dateCounts = {};
  shipmentsAgg.forEach((d) => {
    dateCounts[d._id] = d.count;
  });

  const labels = [];
  const shipmentsSeries = [];
  for (let i = 0; i < days; i++) {
    const dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const key = dt.toISOString().slice(0, 10);
    labels.push(key);
    shipmentsSeries.push(dateCounts[key] || 0);
  }

  res.status(200).json({
    totalShipments,
    totalShippers,
    totalCarriers,
    chart: {
      labels,
      shipmentsSeries,
    },
  });
};

// Return shipments timeseries for the authenticated user (last 7 days)
export const getMyShipments = async (req, res) => {
  const userId = req.user.userId;
  const role = req.user.role;

  const days = 7;
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1));

  const match = { createdAt: { $gte: start } };

  if (role === "shipper") {
    match.shipper = { $eq: userId };
  } else if (role === "carrier") {
    match.carrier = { $eq: userId };
  } else {
    // admin: show all shipments
  }

  const agg = await Shipment.aggregate([
    { $match: match },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const dateCounts = {};
  agg.forEach((d) => {
    dateCounts[d._id] = d.count;
  });

  const labels = [];
  const series = [];
  for (let i = 0; i < days; i++) {
    const dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const key = dt.toISOString().slice(0, 10);
    labels.push(key);
    series.push(dateCounts[key] || 0);
  }

  res.status(200).json({ labels, series });
};

export default { getStats };
