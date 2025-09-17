import {
  ArrowLeft,
  Building,
  Calendar,
  MapPin,
  Package,
  Truck,
  User,
  Phone,
  Mail,
  Clock,
  Weight,
  Ruler,
  DollarSign,
  FileText,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MapComponent from "../../components/MapComponent";
import useAuth from "../../hooks/useAuth";
import useSocket from "../../hooks/useSocket";

// Static shipments data (same as in ShipmentsList)
const staticShipmentsData = {
  "SHP001234567890": {
    _id: "SHP001234567890",
    status: "In Transit",
    shipperName: "Ahmed Hassan",
    shipper: { 
      company: "Tech Solutions Egypt",
      email: "ahmed@techsolutions.com",
      phone: "+20 123 456 7890"
    },
    pickupLocation: { 
      address: "Cairo Technology Park, New Cairo, Cairo, Egypt",
      coordinates: { coordinates: [31.4951, 30.0315] }
    },
    deliveryLocation: { 
      address: "Alexandria Free Zone, Alexandria, Egypt",
      coordinates: { coordinates: [29.8869, 31.1864] }
    },
    cargoType: "Electronics - Laptops & Tablets",
    weight: 250,
    dimensions: { length: 120, width: 80, height: 60 },
    price: 1200,
    estimatedDeliveryDate: "2024-12-20T14:00:00Z",
    createdAt: "2024-12-15T10:30:00Z",
    updatedAt: "2024-12-16T09:15:00Z",
    carrier: {
      _id: "carrier123",
      name: "Mohamed Ali",
      company: "Fast Express Logistics",
      phone: "+20 100 123 4567"
    },
    trackingNumber: "TRK001234",
    notes: "Handle with care - Fragile electronics\nDelivery between 2-5 PM\nContact recipient 1 hour before arrival",
    currentLocation: { coordinates: [30.8025, 30.9999] }, // Somewhere between Cairo and Alexandria
    statusHistory: [
      { status: "Pending", timestamp: "2024-12-15T10:30:00Z", note: "Shipment created and waiting for carrier" },
      { status: "In Transit", timestamp: "2024-12-16T09:15:00Z", note: "Picked up by carrier Mohamed Ali" }
    ]
  },
  "SHP001234567891": {
    _id: "SHP001234567891",
    status: "Pending",
    shipperName: "Fatma Ibrahim",
    shipper: { 
      company: "Nile Textiles Co.",
      email: "fatma@niletextiles.com",
      phone: "+20 122 987 6543"
    },
    pickupLocation: { 
      address: "Industrial Zone, 6th October City, Giza, Egypt",
      coordinates: { coordinates: [31.0522, 29.9097] }
    },
    deliveryLocation: { 
      address: "Aswan Textile Market, Aswan, Egypt",
      coordinates: { coordinates: [32.8998, 24.0889] }
    },
    cargoType: "Textiles - Cotton Fabrics",
    weight: 180,
    dimensions: { length: 200, width: 100, height: 40 },
    price: 800,
    estimatedDeliveryDate: "2024-12-22T16:00:00Z",
    createdAt: "2024-12-14T14:20:00Z",
    updatedAt: "2024-12-14T14:20:00Z",
    carrier: null,
    trackingNumber: "TRK001235",
    notes: "Cotton fabrics for local market\nDry storage required\nWeigh upon delivery",
    statusHistory: [
      { status: "Pending", timestamp: "2024-12-14T14:20:00Z", note: "Awaiting carrier assignment" }
    ]
  },
  "SHP001234567892": {
    _id: "SHP001234567892",
    status: "Delivered",
    shipperName: "Dr. Sarah Mohamed",
    shipper: { 
      company: "MedSupply Egypt",
      email: "sarah@medsupply.com",
      phone: "+20 127 555 4444"
    },
    pickupLocation: { 
      address: "Port Said Medical Warehouse, Port Said, Egypt",
      coordinates: { coordinates: [32.3019, 31.2565] }
    },
    deliveryLocation: { 
      address: "Luxor General Hospital, Luxor, Egypt",
      coordinates: { coordinates: [32.6396, 25.6872] }
    },
    cargoType: "Medical Supplies - Emergency Equipment",
    weight: 75,
    dimensions: { length: 60, width: 40, height: 30 },
    price: 1500,
    estimatedDeliveryDate: "2024-12-18T10:00:00Z",
    createdAt: "2024-12-12T09:15:00Z",
    updatedAt: "2024-12-18T11:30:00Z",
    carrier: {
      _id: "carrier456",
      name: "Hassan Mahmoud",
      company: "MedTrans Express",
      phone: "+20 101 987 6543"
    },
    trackingNumber: "TRK001236",
    notes: "Emergency medical supplies\nTemperature controlled transport\nPriority delivery confirmed",
    deliveredAt: "2024-12-18T11:30:00Z",
    statusHistory: [
      { status: "Pending", timestamp: "2024-12-12T09:15:00Z", note: "Medical supplies ready for urgent delivery" },
      { status: "In Transit", timestamp: "2024-12-17T08:00:00Z", note: "En route with temperature control" },
      { status: "Delivered", timestamp: "2024-12-18T11:30:00Z", note: "Successfully delivered to hospital staff" }
    ]
  },
  "SHP001234567893": {
    _id: "SHP001234567893",
    status: "In Transit",
    shipperName: "Omar Farouk",
    shipper: { 
      company: "Fresh Foods Distribution",
      email: "omar@freshfoods.com",
      phone: "+20 120 333 2222"
    },
    pickupLocation: { 
      address: "Mansoura Food Processing Plant, Mansoura, Egypt",
      coordinates: { coordinates: [31.3584, 31.0409] }
    },
    deliveryLocation: { 
      address: "Resort Hotels, Sharm El Sheikh, Egypt",
      coordinates: { coordinates: [34.3302, 27.9158] }
    },
    cargoType: "Food Products - Fresh Produce & Dairy",
    weight: 320,
    dimensions: { length: 180, width: 120, height: 100 },
    price: 950,
    estimatedDeliveryDate: "2024-12-21T06:00:00Z",
    createdAt: "2024-12-13T16:45:00Z",
    updatedAt: "2024-12-19T12:00:00Z",
    carrier: {
      _id: "carrier789",
      name: "Khaled Nasser",
      company: "Desert Express Transport",
      phone: "+20 106 111 9999"
    },
    trackingNumber: "TRK001237",
    notes: "Refrigerated transport required\nEarly morning delivery preferred\nCheck expiry dates upon arrival",
    currentLocation: { coordinates: [32.5498, 26.8206] }, // Somewhere on route
    statusHistory: [
      { status: "Pending", timestamp: "2024-12-13T16:45:00Z", note: "Fresh produce ready for refrigerated transport" },
      { status: "In Transit", timestamp: "2024-12-19T12:00:00Z", note: "En route with refrigeration maintained" }
    ]
  },
  "SHP001234567894": {
    _id: "SHP001234567894",
    status: "Cancelled",
    shipperName: "Mona Abdel Rahman",
    shipper: { 
      company: "Home & Office Furniture",
      email: "mona@homefurniture.com",
      phone: "+20 128 777 5555"
    },
    pickupLocation: { 
      address: "Furniture Workshop, Tanta, Egypt",
      coordinates: { coordinates: [31.0004, 30.7865] }
    },
    deliveryLocation: { 
      address: "Red Sea Resort, Hurghada, Egypt",
      coordinates: { coordinates: [33.8116, 27.2578] }
    },
    cargoType: "Furniture - Office Desks & Chairs",
    weight: 450,
    dimensions: { length: 220, width: 150, height: 80 },
    price: 1800,
    estimatedDeliveryDate: "2024-12-19T14:00:00Z",
    createdAt: "2024-12-11T11:30:00Z",
    updatedAt: "2024-12-16T16:20:00Z",
    carrier: {
      _id: "carrier101",
      name: "Ali Mansour",
      company: "Red Sea Cargo Services",
      phone: "+20 109 444 7777"
    },
    trackingNumber: "TRK001238",
    notes: "Heavy furniture items\nAssembly service not included\nCancelled due to road conditions",
    cancelledAt: "2024-12-16T16:20:00Z",
    cancelReason: "Severe weather conditions affecting desert routes",
    statusHistory: [
      { status: "Pending", timestamp: "2024-12-11T11:30:00Z", note: "Large furniture shipment scheduled" },
      { status: "Cancelled", timestamp: "2024-12-16T16:20:00Z", note: "Cancelled due to severe weather conditions" }
    ]
  }
};

// Status badge styles
const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  "In Transit": "bg-blue-100 text-blue-800 border-blue-200",
  Delivered: "bg-green-100 text-green-800 border-green-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
};

export default function ShipmentDetails() {
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { subscribe } = useSocket();

  // Load shipment details from static data
  useEffect(() => {
    const loadShipment = async () => {
      try {
        setLoading(true);
        setError("");

        // Simulate loading time
        await new Promise(resolve => setTimeout(resolve, 800));

        const shipmentData = staticShipmentsData[id];
        if (shipmentData) {
          setShipment(shipmentData);
        } else {
          setError("Shipment not found");
        }
      } catch (err) {
        setError(err.toString());
      } finally {
        setLoading(false);
      }
    };

    loadShipment();
  }, [id]);

  // Subscribe to real-time updates
  useEffect(() => {
    if (!id) return;

    const unsubscribeStatus = subscribe("shipment:statusUpdated", (data) => {
      if (data.id === id) {
        setShipment((prev) => (prev ? { ...prev, status: data.status } : prev));
      }
    });

    return () => {
      unsubscribeStatus();
    };
  }, [id, subscribe]);

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "Not specified";
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format time
  const formatTime = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-sm p-12">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full border-4 border-t-4 border-blue-500 h-12 w-12"></div>
            <span className="ml-4 text-gray-600">Loading shipment details...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !shipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-sm p-12 text-center max-w-md">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <Package className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {error || "Shipment not found"}
          </h2>
          <p className="text-gray-600 mb-6">
            The shipment you're looking for doesn't exist or couldn't be loaded.
          </p>
          <button
            onClick={() => navigate("/dashboard/shipments")}
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shipments
          </button>
        </div>
      </div>
    );
  }

  const isCarrier = user?.role === "carrier";
  const canUpdateStatus = isCarrier && (shipment.status === "Pending" || shipment.status === "In Transit");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <div className="flex items-center mb-2">
                <button
                  onClick={() => navigate("/dashboard/shipments")}
                  className="mr-3 p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Shipment Details
                  </h1>
                  <p className="text-sm text-gray-500">ID: #{shipment._id.slice(-8)}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">Tracking: {shipment.trackingNumber}</p>
            </div>

            <div className="flex items-center space-x-4">
              <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border ${statusStyles[shipment.status] || "bg-gray-100 text-gray-800"}`}>
                <div className="w-2 h-2 rounded-full bg-current mr-2"></div>
                {shipment.status}
              </span>

              {canUpdateStatus && (
                <div className="flex space-x-2">
                  {shipment.status === "Pending" && (
                    <button className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium">
                      <Truck className="mr-2 h-4 w-4" />
                      Accept Shipment
                    </button>
                  )}

                  {shipment.status === "In Transit" && (
                    <button className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-medium">
                      <Package className="mr-2 h-4 w-4" />
                      Mark as Delivered
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipment Information */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <User className="mr-3 h-5 w-5 text-blue-600" />
                Shipment Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Shipper Name</dt>
                    <dd className="text-sm text-gray-900 font-medium">{shipment.shipperName}</dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Company</dt>
                    <dd className="text-sm text-gray-900">{shipment.shipper?.company || "Not specified"}</dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Contact Email</dt>
                    <dd className="text-sm text-gray-900 flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      {shipment.shipper?.email || "Not provided"}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Phone Number</dt>
                    <dd className="text-sm text-gray-900 flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      {shipment.shipper?.phone || "Not provided"}
                    </dd>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Cargo Type</dt>
                    <dd className="text-sm text-gray-900 font-medium flex items-center">
                      <Package className="h-4 w-4 mr-2 text-gray-400" />
                      {shipment.cargoType}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Weight</dt>
                    <dd className="text-sm text-gray-900 flex items-center">
                      <Weight className="h-4 w-4 mr-2 text-gray-400" />
                      {shipment.weight} kg
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Dimensions (L×W×H)</dt>
                    <dd className="text-sm text-gray-900 flex items-center">
                      <Ruler className="h-4 w-4 mr-2 text-gray-400" />
                      {shipment.dimensions?.length} × {shipment.dimensions?.width} × {shipment.dimensions?.height} cm
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Price</dt>
                    <dd className="text-sm text-gray-900 font-semibold flex items-center">
                      <DollarSign className="h-4 w-4 mr-2 text-green-500" />
                      ${shipment.price}
                    </dd>
                  </div>
                </div>
              </div>

              {shipment.notes && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <dt className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                    <FileText className="h-4 w-4 mr-2" />
                    Notes
                  </dt>
                  <dd className="text-sm text-gray-900 bg-gray-50 p-4 rounded-lg whitespace-pre-line">
                    {shipment.notes}
                  </dd>
                </div>
              )}
            </div>

            {/* Locations */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <MapPin className="mr-3 h-5 w-5 text-blue-600" />
                Pickup & Delivery Locations
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h3 className="font-medium text-green-800 mb-2 flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-green-600" />
                    Pickup Location
                  </h3>
                  <p className="text-sm text-green-700">{shipment.pickupLocation.address}</p>
                </div>

                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <h3 className="font-medium text-red-800 mb-2 flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-red-600" />
                    Delivery Location
                  </h3>
                  <p className="text-sm text-red-700">{shipment.deliveryLocation.address}</p>
                </div>
              </div>
            </div>

            {/* Carrier Information */}
            {shipment.carrier && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Truck className="mr-3 h-5 w-5 text-blue-600" />
                  Carrier Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Carrier Name</dt>
                    <dd className="text-sm text-gray-900 font-medium">{shipment.carrier.name}</dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Company</dt>
                    <dd className="text-sm text-gray-900">{shipment.carrier.company}</dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500 mb-1">Phone Number</dt>
                    <dd className="text-sm text-gray-900 flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      {shipment.carrier.phone}
                    </dd>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Map */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="mr-2 h-5 w-5 text-blue-600" />
                Route Map
              </h2>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <p className="text-gray-500 text-sm">Interactive map would appear here</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <Clock className="mr-2 h-5 w-5 text-blue-600" />
                Shipment Timeline
              </h2>

              <div className="space-y-4">
                {shipment.statusHistory?.map((event, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-3 h-3 rounded-full mt-2 ${
                      event.status === 'Delivered' ? 'bg-green-500' :
                      event.status === 'In Transit' ? 'bg-blue-500' :
                      event.status === 'Cancelled' ? 'bg-red-500' :
                      'bg-yellow-500'
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900">{event.status}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {formatDate(event.timestamp)} at {formatTime(event.timestamp)}
                      </div>
                      {event.note && (
                        <div className="text-xs text-gray-600 mt-1">{event.note}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Dates */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="mr-2 h-5 w-5 text-blue-600" />
                Important Dates
              </h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Created:</span>
                  <span className="text-sm text-gray-900">{formatDate(shipment.createdAt)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Est. Delivery:</span>
                  <span className="text-sm text-gray-900">{formatDate(shipment.estimatedDeliveryDate)}</span>
                </div>
                
                {shipment.deliveredAt && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Delivered:</span>
                    <span className="text-sm text-green-600 font-medium">{formatDate(shipment.deliveredAt)}</span>
                  </div>
                )}
                
                {shipment.cancelledAt && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Cancelled:</span>
                    <span className="text-sm text-red-600 font-medium">{formatDate(shipment.cancelledAt)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}