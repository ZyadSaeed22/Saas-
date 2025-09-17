import { CheckCircle, Clock, MapPin, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import * as shipmentService from "../../services/shipmentService";

export default function TrackDeliveries() {
  const { user } = useAuth();
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        setLoading(true);
        const data = await shipmentService.getShipments();
        // API returns an object: { shipments, count, totalShipments, numOfPages }
        const arr = Array.isArray(data) ? data : data?.shipments ?? [];
        // Filter shipments that are assigned to this carrier or are available
        const carrierShipments = arr.filter(
          (shipment) =>
            shipment.carrier === user?._id ||
            (!shipment.carrier && shipment.status === "Pending")
        );
        setShipments(carrierShipments);
      } catch (err) {
        setError("Failed to fetch shipments");
        console.error("Error fetching shipments:", err, "response:", err?.response ?? null);
      } finally {
        setLoading(false);
      }
    };

    fetchShipments();
  }, [user, refreshKey]);

  const handleStatusUpdate = async (shipmentId, newStatus) => {
    try {
      await shipmentService.updateShipmentStatus(shipmentId, newStatus);
      // trigger effect to refetch
      setRefreshKey((k) => k + 1);
    } catch (err) {
      setError("Failed to update shipment status");
      console.error("Error updating shipment:", err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "In Transit":
        return "bg-blue-100 text-blue-800";
      case "Delivered":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return <Clock className="h-4 w-4" />;
      case "In Transit":
        return <Truck className="h-4 w-4" />;
      case "Delivered":
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const filteredShipments = shipments.filter((shipment) => {
    if (filter === "all") return true;
    return shipment.status.toLowerCase() === filter.toLowerCase();
  });

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="animate-spin rounded-full border-4 border-t-4 border-blue-500 h-12 w-12"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Track Deliveries</h1>
        <p className="text-gray-600">
          Manage and track your assigned deliveries
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: "all", label: "All Deliveries" },
              { key: "pending", label: "Pending" },
              { key: "in transit", label: "In Transit" },
              { key: "delivered", label: "Delivered" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === tab.key
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Shipments List */}
      <div className="space-y-4">
        {filteredShipments.length === 0 ? (
          <div className="text-center py-12">
            <Truck className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No deliveries found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {filter === "all"
                ? "You don't have any assigned deliveries yet."
                : `No deliveries with status "${filter}".`}
            </p>
          </div>
        ) : (
          filteredShipments.map((shipment) => (
            <div
              key={shipment._id}
              className="bg-white rounded-lg shadow border border-gray-200 p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-medium text-gray-900">
                      {shipment.shipperName}
                    </h3>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        shipment.status
                      )}`}
                    >
                      {getStatusIcon(shipment.status)}
                      <span className="ml-1">{shipment.status}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-1">
                        Pickup Location
                      </h4>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        {shipment.pickupLocation.address}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-1">
                        Delivery Location
                      </h4>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        {shipment.deliveryLocation.address}
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600">
                    <p>
                      <span className="font-medium">Cargo Type:</span>{" "}
                      {shipment.cargoType}
                    </p>
                    {shipment.distance && (
                      <p>
                        <span className="font-medium">Distance:</span>{" "}
                        {shipment.distance.toFixed(2)} km
                      </p>
                    )}
                  </div>
                </div>

                <div className="ml-4 flex flex-col space-y-2">
                  {shipment.status === "Pending" && (
                    <button
                      onClick={() =>
                        handleStatusUpdate(shipment._id, "In Transit")
                      }
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <Truck className="h-4 w-4 mr-1" />
                      Start Delivery
                    </button>
                  )}
                  {shipment.status === "In Transit" && (
                    <button
                      onClick={() =>
                        handleStatusUpdate(shipment._id, "Delivered")
                      }
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Mark Delivered
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
