import { useState } from "react";
import { ArrowRight, Box, Filter, MapPin, Truck, Package, Calendar } from "lucide-react";

export default function MapPage() {
  const [shipments] = useState([
    {
      _id: "fake123",
      shipperName: "Demo Shipper",
      status: "In Transit",
      createdAt: "2025-09-17T10:00:00Z",
      pickupLocation: {
        address: "123 Main St, Cairo, Egypt",
        coordinates: {
          coordinates: [31.2357, 30.0444], // Cairo
        },
      },
      deliveryLocation: {
        address: "456 Elm St, Alexandria, Egypt",
        coordinates: {
          coordinates: [31.2001, 29.9187], // Alexandria
        },
      },
      currentLocation: {
        coordinates: {
          coordinates: [31.2179, 30.0311], // Between Cairo and Alexandria
        },
      },
    },
  ]);
  
  const [loading] = useState(false);
  const [error] = useState("");
  const [selectedShipment, setSelectedShipment] = useState(shipments[0]);
  const [statusFilter, setStatusFilter] = useState("");

  const formatDate = (dateString) => {
    if (!dateString) return "غير محدد";
    return new Date(dateString).toLocaleDateString("ar-EG");
  };

  const MapComponent = ({ pickup, delivery, current }) => {
    return (
      <div className="h-full w-full relative rounded-lg overflow-hidden">
        <img
          src="https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/31.2357,30.0444,7,0/800x600?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4M29iazA2Z2gycXA4N2pmbDZmangifQ.-g_vE53SD2WrJ6tFX7QHmA"
          alt="خريطة تتبع الشحنة"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/800x600?text=Map+Placeholder";
          }}
        />
        
        {/* نقطة الاستلام */}
        <div
          className="absolute top-[30%] left-[25%] bg-green-500 h-4 w-4 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-md border-2 border-white"
          title="نقطة الاستلام (القاهرة)"
        >
          <div className="absolute top-5 left-1/2 transform -translate-x-1/2 bg-white text-green-700 text-xs font-medium px-2 py-1 rounded shadow whitespace-nowrap">
            نقطة الاستلام
          </div>
        </div>
        
        {/* نقطة التسليم */}
        <div
          className="absolute top-[70%] left-[75%] bg-blue-500 h-4 w-4 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-md border-2 border-white"
          title="نقطة التسليم (الإسكندرية)"
        >
          <div className="absolute top-5 left-1/2 transform -translate-x-1/2 bg-white text-blue-700 text-xs font-medium px-2 py-1 rounded shadow whitespace-nowrap">
            نقطة التسليم
          </div>
        </div>
        
        {/* الموقع الحالي */}
        <div
          className="absolute top-1/2 left-1/2 bg-yellow-500 h-4 w-4 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-md border-2 border-white animate-pulse"
          title="الموقع الحالي"
        >
          <div className="absolute top-5 left-1/2 transform -translate-x-1/2 bg-white text-yellow-700 text-xs font-medium px-2 py-1 rounded shadow whitespace-nowrap">
            الموقع الحالي
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white p-5 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <MapPin className="h-7 w-7" />
          نظام تتبع الشحنات
        </h1>
        <div className="flex flex-wrap justify-between items-center mt-4 gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            <span className="text-sm font-medium">تصفية:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setStatusFilter("")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  statusFilter === ""
                    ? "bg-white text-blue-700"
                    : "bg-blue-400 text-white hover:bg-blue-300"
                }`}
              >
                الكل
              </button>
              <button
                onClick={() => setStatusFilter("Pending")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  statusFilter === "Pending"
                    ? "bg-white text-blue-700"
                    : "bg-blue-400 text-white hover:bg-blue-300"
                }`}
              >
                قيد الانتظار
              </button>
              <button
                onClick={() => setStatusFilter("In Transit")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  statusFilter === "In Transit"
                    ? "bg-white text-blue-700"
                    : "bg-blue-400 text-white hover:bg-blue-300"
                }`}
              >
                في الطريق
              </button>
            </div>
          </div>
          <div className="text-sm">
            <span>عرض {shipments.length} من {shipments.length} شحنة</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow overflow-hidden h-full">
            <div className="border-b border-gray-200 p-4 bg-gray-50">
              <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                <Package className="h-5 w-5" />
                قائمة الشحنات
              </h2>
            </div>
            <div className="h-[calc(100vh-16rem)] overflow-y-auto">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full border-4 border-t-4 border-blue-500 h-8 w-8"></div>
                </div>
              ) : shipments.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <Box className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    لا توجد شحنات
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {statusFilter
                      ? `لا توجد شحنات بحالة "${statusFilter}"`
                      : "لا توجد شحنات متاحة في الوقت الحالي."}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {shipments.map((shipment) => (
                    <li key={shipment._id}>
                      <button
                        className={`w-full px-4 py-3 text-left transition-all hover:bg-blue-50 ${
                          selectedShipment?._id === shipment._id
                            ? "bg-blue-50 border-r-4 border-blue-500"
                            : ""
                        }`}
                        onClick={() => setSelectedShipment(shipment)}
                      >
                        <div className="flex justify-between items-center">
                          <p className="text-sm font-medium text-gray-900">
                            شحنة {shipment.shipperName}
                          </p>
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                              shipment.status === "Pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : shipment.status === "In Transit"
                                ? "bg-blue-100 text-blue-800"
                                : shipment.status === "Delivered"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {shipment.status === "Pending" ? "⏳ قيد الانتظار" : 
                             shipment.status === "In Transit" ? "🚚 في الطريق" : 
                             shipment.status === "Delivered" ? "✅ تم التسليم" : 
                             shipment.status}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center text-xs text-gray-500">
                          <Truck className="h-3 w-3 ml-1" />
                          <span className="truncate">
                            القاهرة → الإسكندرية
                          </span>
                        </div>
                        <div className="mt-1 flex items-center text-xs text-gray-500">
                          <Calendar className="h-3 w-3 ml-1" />
                          <span>{formatDate(shipment.createdAt)}</span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow overflow-hidden h-[calc(100vh-16rem)]">
            {selectedShipment ? (
              <div className="h-full flex flex-col">
                <div className="border-b border-gray-200 p-4 bg-gray-50">
                  <h2 className="text-lg font-medium text-gray-900">
                    شحنة {selectedShipment.shipperName}
                  </h2>
                  <div className="mt-1 flex items-center text-sm text-gray-500">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 ml-1" />
                      {selectedShipment.pickupLocation.address}{" "}
                      <ArrowRight className="mx-2 h-3 w-3" />{" "}
                      {selectedShipment.deliveryLocation.address}
                    </div>
                  </div>
                </div>
                <div className="flex-1 p-2">
                  <MapComponent
                    pickup={
                      selectedShipment.pickupLocation.coordinates.coordinates
                    }
                    delivery={
                      selectedShipment.deliveryLocation.coordinates.coordinates
                    }
                    current={
                      selectedShipment.currentLocation
                        ? selectedShipment.currentLocation.coordinates
                            .coordinates
                        : null
                    }
                  />
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <Box className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    لم يتم اختيار شحنة
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    اختر شحنة لعرضها على الخريطة
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}