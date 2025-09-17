import api from "./api";

// Get all shipments (filtered by role automatically on backend)
export const getShipments = async (filters = {}) => {
  try {
    const queryParams = new URLSearchParams();

    // Add filter parameters
    if (filters.status) {
      queryParams.append("status", filters.status);
    }

    if (filters.page) {
      queryParams.append("page", filters.page);
    }

    if (filters.limit) {
      queryParams.append("limit", filters.limit);
    }

    const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
    const response = await api.get(`/shipments${query}`);

    return response.data;
  } catch (error) {
    throw error.response?.data?.error || "Failed to fetch shipments";
  }
};

// Get shipment by ID
export const getShipmentById = async (shipmentId) => {
  try {
    const response = await api.get(`/shipments/${shipmentId}`);
    return response.data.shipment;
  } catch (error) {
    throw error.response?.data?.error || "Failed to fetch shipment details";
  }
};

// Create new shipment (for shipper role)
export const createShipment = async (shipmentData) => {
  try {
    const response = await api.post("/shipments", shipmentData);
    return response.data.shipment;
  } catch (error) {
    throw error.response?.data?.error || "Failed to create shipment";
  }
};

// Update shipment status (for carrier role)
export const updateShipmentStatus = async (
  shipmentId,
  status,
  currentLocation
) => {
  try {
    const response = await api.patch(`/shipments/${shipmentId}/status`, {
      status,
      currentLocation,
    });
    return response.data.shipment;
  } catch (error) {
    throw error.response?.data?.error || "Failed to update shipment status";
  }
};

// Get shipments by distance (admin only)
export const getShipmentsByDistance = async (
  longitude,
  latitude,
  distance = 100
) => {
  try {
    const response = await api.get(`/shipments/distance`, {
      params: { longitude, latitude, distance },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || "Failed to fetch nearby shipments";
  }
};
