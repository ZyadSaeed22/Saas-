import api from "./api";

export const getMyShipmentsSeries = async () => {
  try {
    const res = await api.get("/stats/my-shipments");
    return res.data; // { labels, series }
  } catch (err) {
    throw err.response?.data?.error || "Failed to load user stats";
  }
};

export default { getMyShipmentsSeries };
