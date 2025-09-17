import api from "./api";

export const getStats = async () => {
  try {
    const res = await api.get("/stats");
    return res.data;
  } catch (err) {
    throw err.response?.data?.error || "Failed to load stats";
  }
};

export default { getStats };
