import { ArrowRight, Calendar, MapPin, Package, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// Status badge styles
const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-800",
  "In Transit": "bg-blue-100 text-blue-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

export default function ShipmentCard({ shipment, onUpdateStatus }) {
  const { user } = useAuth();
  const isCarrier = user?.role === "carrier";

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "Not specified";
    return new Date(dateString).toLocaleDateString();
  };

  // Truncate address
  const truncateAddress = (address) => {
    if (!address) return "";
    return address.length > 30 ? `${address.substring(0, 30)}...` : address;
  };

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow">
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Package className="h-5 w-5 text-blue-500" />
            <h3 className="ml-2 text-lg font-medium text-gray-900">
              {shipment.shipperName}'s Shipment
            </h3>
          </div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
              statusStyles[shipment.status] || "bg-gray-100 text-gray-800"
            }`}
          >
            {shipment.status}
          </span>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-start">
            <MapPin className="mr-1.5 h-4 w-4 text-gray-500 mt-0.5" />
            <div>
              <p className="text-gray-500">Pickup</p>
              <p className="text-gray-700">
                {truncateAddress(shipment.pickupLocation.address)}
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowRight className="h-4 w-4 text-gray-400" />
          </div>

          <div className="flex items-start">
            <MapPin className="mr-1.5 h-4 w-4 text-gray-500 mt-0.5" />
            <div>
              <p className="text-gray-500">Delivery</p>
              <p className="text-gray-700">
                {truncateAddress(shipment.deliveryLocation.address)}
              </p>
            </div>
          </div>

          <div className="flex items-center">
            <Package className="mr-1.5 h-4 w-4 text-gray-500" />
            <p className="text-gray-700">{shipment.cargoType}</p>
          </div>

          {shipment.estimatedDeliveryDate && (
            <div className="flex items-center">
              <Calendar className="mr-1.5 h-4 w-4 text-gray-500" />
              <p className="text-gray-700">
                Est. delivery: {formatDate(shipment.estimatedDeliveryDate)}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-gray-200 bg-gray-50 p-4 flex justify-between items-center">
        <Link
          to={`/dashboard/shipments/${shipment._id}`}
          className="text-sm font-medium text-blue-600 hover:text-blue-500"
        >
          View Details
        </Link>

        {isCarrier && shipment.status === "Pending" && (
          <button
            onClick={() => onUpdateStatus(shipment._id, "In Transit")}
            className="inline-flex items-center rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-100"
          >
            <Truck className="mr-1.5 h-4 w-4" />
            Accept Shipment
          </button>
        )}

        {isCarrier &&
          shipment.status === "In Transit" &&
          shipment.carrier === user.id && (
            <button
              onClick={() => onUpdateStatus(shipment._id, "Delivered")}
              className="inline-flex items-center rounded-md bg-green-50 px-3 py-1 text-sm font-medium text-green-700 hover:bg-green-100"
            >
              <Truck className="mr-1.5 h-4 w-4" />
              Mark as Delivered
            </button>
          )}
      </div>
    </div>
  );
}
