import { Filter, RefreshCcw, Package, Truck, MapPin, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ShipmentCard from "../../components/ShipmentCard";
import useAuth from "../../hooks/useAuth";
import useSocket from "../../hooks/useSocket";
import {
  getShipments,
  updateShipmentStatus,
} from "../../services/shipmentService";
import ProgressCircle from "../../components/ProgressCircle";

export default function ShipmentsList() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  
  const { user } = useAuth();
  const { subscribe } = useSocket();

  // Static shipments data for demo
  const staticShipments = [
    {
      _id: "SHP001234567890",
      status: "In Transit",
      pickupLocation: { address: "Cairo, Egypt" },
      deliveryLocation: { address: "Alexandria, Egypt" },
      cargoType: "Electronics",
      weight: "250 kg",
      estimatedDelivery: "2024-12-20",
      createdAt: "2024-12-15T10:30:00Z",
      carrier: "Fast Express",
      trackingNumber: "TRK001234"
    },
    {
      _id: "SHP001234567891",
      status: "Pending",
      pickupLocation: { address: "Giza, Egypt" },
      deliveryLocation: { address: "Aswan, Egypt" },
      cargoType: "Textiles",
      weight: "180 kg",
      estimatedDelivery: "2024-12-22",
      createdAt: "2024-12-14T14:20:00Z",
      carrier: "Nile Logistics",
      trackingNumber: "TRK001235"
    },
    {
      _id: "SHP001234567892",
      status: "Delivered",
      pickupLocation: { address: "Port Said, Egypt" },
      deliveryLocation: { address: "Luxor, Egypt" },
      cargoType: "Medical Supplies",
      weight: "75 kg",
      estimatedDelivery: "2024-12-18",
      createdAt: "2024-12-12T09:15:00Z",
      carrier: "MedTrans",
      trackingNumber: "TRK001236"
    },
    {
      _id: "SHP001234567893",
      status: "In Transit",
      pickupLocation: { address: "Mansoura, Egypt" },
      deliveryLocation: { address: "Sharm El Sheikh, Egypt" },
      cargoType: "Food Products",
      weight: "320 kg",
      estimatedDelivery: "2024-12-21",
      createdAt: "2024-12-13T16:45:00Z",
      carrier: "Desert Express",
      trackingNumber: "TRK001237"
    },
    {
      _id: "SHP001234567894",
      status: "Cancelled",
      pickupLocation: { address: "Tanta, Egypt" },
      deliveryLocation: { address: "Hurghada, Egypt" },
      cargoType: "Furniture",
      weight: "450 kg",
      estimatedDelivery: "2024-12-19",
      createdAt: "2024-12-11T11:30:00Z",
      carrier: "Red Sea Cargo",
      trackingNumber: "TRK001238"
    }
  ];

  // Load shipments
  useEffect(() => {
    const loadShipments = async () => {
      try {
        setLoading(true);
        setError("");

        // Simulate loading time
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Use static data for now
        const filteredShipments = statusFilter 
          ? staticShipments.filter(s => s.status === statusFilter)
          : staticShipments;
        
        setShipments(filteredShipments);
      } catch (_err) {
        setError(_err.toString());
      } finally {
        setLoading(false);
      }
    };

    loadShipments();
  }, [statusFilter, refreshKey]);

  // Subscribe to real-time updates
  useEffect(() => {
    if (!user) return;

    const unsubscribeCreated = subscribe("shipment:created", () => {
      if (user.role === "carrier" || user.role === "admin") {
        setRefreshKey((prev) => prev + 1);
      }
    });

    const unsubscribeStatus = subscribe("shipment:statusUpdated", (data) => {
      setShipments((prev) =>
        prev.map((shipment) =>
          shipment._id === data.id
            ? { ...shipment, status: data.status }
            : shipment
        )
      );
    });

    return () => {
      unsubscribeCreated();
      unsubscribeStatus();
    };
  }, [user, subscribe]);

  // Handle status update
  const handleUpdateStatus = async (shipmentId, status) => {
    try {
      await updateShipmentStatus(shipmentId, status);
    } catch (err) {
      setError(`Failed to update status: ${err}`);
    }
  };

  // Refresh data
  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "In Transit":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Shipments Overview</h1>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <ProgressCircle value={72} size={50} stroke={6} color="#2563EB" />
                  <p className="text-xs text-gray-500 mt-1">Completion</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleRefresh}
                className="inline-flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200 font-medium"
              >
                <RefreshCcw className="mr-2 h-4 w-4" />
                Refresh
              </button>
              
              {user?.role === "shipper" && (
                <Link
                  to="/dashboard/create"
                  className="inline-flex items-center px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium shadow-sm"
                >
                  <Package className="mr-2 h-4 w-4" />
                  Create Shipment
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Status Filter */}
        <div className="mb-6 bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter by status:</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {["", "Pending", "In Transit", "Delivered", "Cancelled"].map((status) => (
                <button
                  key={status || "all"}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    statusFilter === status
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {status || "All"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm p-12">
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full border-4 border-t-4 border-blue-500 h-12 w-12"></div>
              <span className="ml-4 text-gray-600">Loading shipments...</span>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
              <h2 className="text-xl font-semibold text-gray-900">
                Shipments List ({shipments.length})
              </h2>
            </div>
            
            {shipments.length === 0 ? (
              <div className="p-12 text-center">
                <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Package className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No shipments found</h3>
                <p className="text-gray-500">
                  {statusFilter
                    ? `No shipments with status "${statusFilter}" found.`
                    : "There are no shipments available at the moment."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Shipment
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Route
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Cargo Details
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Carrier
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Timeline
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {shipments.map((shipment, index) => (
                      <tr 
                        key={shipment._id} 
                        className={`hover:bg-gray-50 transition-colors duration-200 ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <div className="text-sm font-semibold text-gray-900">
                              #{shipment._id.slice(-8)}
                            </div>
                            <div className="text-xs text-gray-500">
                              {shipment.trackingNumber}
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(shipment.status)}`}>
                            <div className="w-1.5 h-1.5 rounded-full bg-current mr-2"></div>
                            {shipment.status}
                          </span>
                        </td>
                        
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <div className="flex flex-col space-y-1">
                              <div className="flex items-center text-sm text-gray-900">
                                <MapPin className="h-3 w-3 text-green-500 mr-1" />
                                {shipment.pickupLocation?.address}
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <MapPin className="h-3 w-3 text-red-500 mr-1" />
                                {shipment.deliveryLocation?.address}
                              </div>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <div className="flex flex-col space-y-1">
                            <div className="text-sm font-medium text-gray-900">
                              {shipment.cargoType}
                            </div>
                            <div className="text-xs text-gray-500">
                              {shipment.weight}
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <Truck className="h-4 w-4 text-blue-500 mr-2" />
                            <span className="text-sm text-gray-900">{shipment.carrier}</span>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4">
                          <div className="flex flex-col space-y-1">
                            <div className="flex items-center text-xs text-gray-500">
                              <Calendar className="h-3 w-3 mr-1" />
                              Created: {new Date(shipment.createdAt).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </div>
                            <div className="flex items-center text-xs text-gray-600">
                              <Calendar className="h-3 w-3 mr-1" />
                              Est. Delivery: {new Date(shipment.estimatedDelivery).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4 text-center">
                          <Link 
                            to={`/dashboard/shipments/${shipment._id}`}
                            className="inline-flex items-center px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-md text-sm font-medium transition-colors duration-200"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}