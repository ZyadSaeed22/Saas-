import { ArrowLeft, Calendar, MapPin, Package, Truck } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MapComponent from "../../components/MapComponent";
import useAuth from "../../hooks/useAuth";
import { createShipment } from "../../services/shipmentService";

export default function CreateShipment() {
  const [formData, setFormData] = useState({
    shipperName: "",
    pickupLocation: {
      coordinates: {
        type: "Point",
        coordinates: [0, 0], // [longitude, latitude]
      },
      address: "",
    },
    deliveryLocation: {
      coordinates: {
        type: "Point",
        coordinates: [0, 0], // [longitude, latitude]
      },
      address: "",
    },
    cargoType: "",
    weight: "",
    dimensions: {
      length: "",
      width: "",
      height: "",
    },
    notes: "",
    price: "",
    estimatedDeliveryDate: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mapMode, setMapMode] = useState("pickup"); // "pickup" or "delivery"
  const [showMap, setShowMap] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData({
        ...formData,
        [parent]: {
          ...formData[parent],
          [child]: value,
        },
      });
    } else if (name.includes("dimensions.")) {
      const dimension = name.split(".")[1];
      setFormData({
        ...formData,
        dimensions: {
          ...formData.dimensions,
          [dimension]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // Handle location selection from map
  const handleLocationSelect = (location) => {
    if (mapMode === "pickup") {
      setFormData({
        ...formData,
        pickupLocation: {
          coordinates: {
            type: "Point",
            coordinates: [location.lng, location.lat],
          },
          address: location.address,
        },
      });
    } else {
      setFormData({
        ...formData,
        deliveryLocation: {
          coordinates: {
            type: "Point",
            coordinates: [location.lng, location.lat],
          },
          address: location.address,
        },
      });
    }

    setShowMap(false);
  };

  // Open map for location selection
  const openLocationMap = (mode) => {
    setMapMode(mode);
    setShowMap(true);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Form validation
    if (
      !formData.shipperName ||
      !formData.pickupLocation.address ||
      !formData.deliveryLocation.address ||
      !formData.cargoType
    ) {
      setError("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createShipment(formData);
      navigate("/dashboard/shipments");
    } catch (err) {
      setError(err.toString());
      setLoading(false);
    }
  };

  // If user is not a shipper, redirect or show message
  if (user?.role !== "shipper") {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
        <p className="text-gray-600 mb-6">
          Only shippers can create new shipments
        </p>
        <button
          onClick={() => navigate("/dashboard/shipments")}
          className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Back to Shipments
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          Create New Shipment
        </h1>
        <button
          onClick={() => navigate("/dashboard/shipments")}
          className="inline-flex items-center rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Back to List
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {showMap ? (
  <div className="rounded-lg bg-gray-900 shadow-md text-white">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-900">
              Select {mapMode === "pickup" ? "Pickup" : "Delivery"} Location
            </h2>
            <button
              onClick={() => setShowMap(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
          <div className="h-96">
            <MapComponent
              onLocationSelect={handleLocationSelect}
              initialLocation={
                mapMode === "pickup"
                  ? formData.pickupLocation.coordinates.coordinates
                  : formData.deliveryLocation.coordinates.coordinates
              }
            />
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white shadow rounded-lg p-6"
        >
          <div>
            <label
              htmlFor="shipperName"
              className="block text-sm font-medium text-gray-700"
            >
              Shipper Name *
            </label>
            <input
              type="text"
              name="shipperName"
              id="shipperName"
              value={formData.shipperName}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Pickup Location *
              </label>
              <div className="mt-1 flex items-center">
                <input
                  type="text"
                  name="pickupLocation.address"
                  value={formData.pickupLocation.address}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-100 cursor-not-allowed"
                  placeholder="Select on map"
                  readOnly
                  required
                />
                <span className="text-xs text-gray-500 ml-2">اختر الموقع من الخريطة فقط</span>
                <button
                  type="button"
                  onClick={() => openLocationMap("pickup")}
                  className="ml-2 inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <MapPin className="h-4 w-4 text-gray-500" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Delivery Location *
              </label>
              <div className="mt-1 flex items-center">
                <input
                  type="text"
                  name="deliveryLocation.address"
                  value={formData.deliveryLocation.address}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-100 cursor-not-allowed"
                  placeholder="Select on map"
                  readOnly
                  required
                />
                <span className="text-xs text-gray-500 ml-2">اختر الموقع من الخريطة فقط</span>
                <button
                  type="button"
                  onClick={() => openLocationMap("delivery")}
                  className="ml-2 inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <MapPin className="h-4 w-4 text-gray-500" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="cargoType"
              className="block text-sm font-medium text-gray-700"
            >
              Cargo Type *
            </label>
            <div className="mt-1 flex items-center">
              <Package className="mr-2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                name="cargoType"
                id="cargoType"
                value={formData.cargoType}
                onChange={handleChange}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="e.g. Electronics, Furniture, etc."
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <label
                htmlFor="weight"
                className="block text-sm font-medium text-gray-700"
              >
                Weight (kg)
              </label>
              <input
                type="number"
                name="weight"
                id="weight"
                value={formData.weight}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700"
              >
                Price
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  name="price"
                  id="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className="block w-full rounded-md border-gray-300 pl-7 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="estimatedDeliveryDate"
                className="block text-sm font-medium text-gray-700"
              >
                Estimated Delivery Date
              </label>
              <div className="mt-1 flex items-center">
                <Calendar className="mr-2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  name="estimatedDeliveryDate"
                  id="estimatedDeliveryDate"
                  value={formData.estimatedDeliveryDate}
                  onChange={handleChange}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Dimensions (cm)
            </label>
            <div className="mt-1 grid grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="dimensions.length"
                  className="block text-xs text-gray-500"
                >
                  Length
                </label>
                <input
                  type="number"
                  name="dimensions.length"
                  id="dimensions.length"
                  value={formData.dimensions.length}
                  onChange={handleChange}
                  min="0"
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label
                  htmlFor="dimensions.width"
                  className="block text-xs text-gray-500"
                >
                  Width
                </label>
                <input
                  type="number"
                  name="dimensions.width"
                  id="dimensions.width"
                  value={formData.dimensions.width}
                  onChange={handleChange}
                  min="0"
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label
                  htmlFor="dimensions.height"
                  className="block text-xs text-gray-500"
                >
                  Height
                </label>
                <input
                  type="number"
                  name="dimensions.height"
                  id="dimensions.height"
                  value={formData.dimensions.height}
                  onChange={handleChange}
                  min="0"
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="notes"
              className="block text-sm font-medium text-gray-700"
            >
              Notes
            </label>
            <textarea
              name="notes"
              id="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Additional information about the shipment"
            ></textarea>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate("/dashboard/shipments")}
              className="mr-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Truck className="mr-1.5 h-4 w-4" />
              {loading ? "Creating..." : "Create Shipment"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
