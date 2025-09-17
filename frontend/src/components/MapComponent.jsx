import {
  GoogleMap,
  InfoWindow,
  Marker,
  Polyline,
  useJsApiLoader,
} from "@react-google-maps/api";
import { MapPin } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

// Map container styles
const containerStyle = {
  width: "100%",
  height: "100%",
};

// Default center (can be overridden by props)
const defaultCenter = {
  lat: 24.774265,
  lng: 46.738586, // Riyadh, Saudi Arabia as default center
};

// Marker icons
const markerIcons = {
  pickup: {
    url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
    scaledSize: { width: 32, height: 32 },
  },
  delivery: {
    url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
    scaledSize: { width: 32, height: 32 },
  },
  current: {
    url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
    scaledSize: { width: 32, height: 32 },
  },
};

export default function MapComponent({
  pickup,
  delivery,
  current,
  readOnly = false,
  initialLocation,
  onLocationSelect,
}) {
  // Load Google Maps API
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "",
    libraries: ["places"],
  });

  // Map state
  const [map, setMap] = useState(null);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [searchAddress, setSearchAddress] = useState("");
  const [geocoder, setGeocoder] = useState(null);

  // Initialize the map
  const onMapLoad = useCallback((mapInstance) => {
    setMap(mapInstance);

    // Initialize geocoder
    if (window.google) {
      setGeocoder(new window.google.maps.Geocoder());
    }
  }, []);

  // Handle map click (for location selection)
  const handleMapClick = useCallback(
    (event) => {
      if (readOnly) return;

      const lat = event.latLng.lat();
      const lng = event.latLng.lng();

      setSelectedLocation({ lat, lng });

      // Geocode the clicked location
      if (geocoder) {
        geocoder.geocode({ location: { lat, lng } }, (results, status) => {
          if (status === "OK" && results[0]) {
            setSearchAddress(results[0].formatted_address);
            setSelectedLocation({
              lat,
              lng,
              address: results[0].formatted_address,
            });
          } else {
            console.error("Geocoder failed:", status);
          }
        });
      }
    },
    [readOnly, geocoder]
  );

  // Select the current location
  const handleLocationSelect = useCallback(() => {
    if (selectedLocation && onLocationSelect) {
      onLocationSelect(selectedLocation);
    }
  }, [selectedLocation, onLocationSelect]);

  // Search for an address
  const handleAddressSearch = useCallback(() => {
    if (!searchAddress || !geocoder) return;

    geocoder.geocode({ address: searchAddress }, (results, status) => {
      if (status === "OK" && results[0]) {
        const lat = results[0].geometry.location.lat();
        const lng = results[0].geometry.location.lng();

        setSelectedLocation({
          lat,
          lng,
          address: results[0].formatted_address,
        });

        if (map) {
          map.panTo({ lat, lng });
          map.setZoom(15);
        }
      } else {
        console.error("Geocoder failed:", status);
      }
    });
  }, [searchAddress, geocoder, map]);

  // Handle key press in search input
  const handleSearchKeyPress = useCallback(
    (event) => {
      if (event.key === "Enter") {
        handleAddressSearch();
      }
    },
    [handleAddressSearch]
  );

  // Set up map bounds to include all markers
  useEffect(() => {
    if (!map || !isLoaded) return;

    const bounds = new window.google.maps.LatLngBounds();
    let hasMarkers = false;

    if (pickup && pickup.length === 2) {
      bounds.extend({ lat: pickup[1], lng: pickup[0] });
      hasMarkers = true;
    }

    if (delivery && delivery.length === 2) {
      bounds.extend({ lat: delivery[1], lng: delivery[0] });
      hasMarkers = true;
    }

    if (current && current.length === 2) {
      bounds.extend({ lat: current[1], lng: current[0] });
      hasMarkers = true;
    }

    if (selectedLocation) {
      bounds.extend({ lat: selectedLocation.lat, lng: selectedLocation.lng });
      hasMarkers = true;
    }

    if (hasMarkers) {
      map.fitBounds(bounds, { padding: 50 });

      // If only one marker, zoom out a bit
      if (
        (pickup && !delivery && !current) ||
        (!pickup && delivery && !current)
      ) {
        map.setZoom(14);
      }
    }
  }, [map, pickup, delivery, current, selectedLocation, isLoaded]);

  // If API fails to load
  if (loadError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gray-100 p-4 text-center">
        <div className="text-gray-600">
          <MapPin className="mx-auto h-8 w-8 text-red-500" />
          <p className="mt-2">Failed to load Google Maps</p>
          <p className="text-sm text-gray-500">
            Please check your API key and internet connection.
          </p>
        </div>
      </div>
    );
  }

  // Loading state
  if (!isLoaded) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full border-4 border-t-4 border-blue-500 h-8 w-8"></div>
      </div>
    );
  }

  // Get map center
  let mapCenter = defaultCenter;

  if (pickup && pickup.length === 2) {
    mapCenter = { lat: pickup[1], lng: pickup[0] };
  } else if (delivery && delivery.length === 2) {
    mapCenter = { lat: delivery[1], lng: delivery[0] };
  } else if (current && current.length === 2) {
    mapCenter = { lat: current[1], lng: current[0] };
  } else if (
    initialLocation &&
    initialLocation.length === 2 &&
    initialLocation[0] !== 0
  ) {
    mapCenter = { lat: initialLocation[1], lng: initialLocation[0] };
  }

  return (
    <div className="relative h-full w-full">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={mapCenter}
        zoom={14}
        onLoad={onMapLoad}
        onClick={handleMapClick}
        options={{
          fullscreenControl: false,
          mapTypeControl: false,
          streetViewControl: false,
          zoomControl: true,
        }}
      >
        {/* Pickup marker */}
        {pickup && pickup.length === 2 && pickup[0] !== 0 && (
          <Marker
            position={{ lat: pickup[1], lng: pickup[0] }}
            icon={markerIcons.pickup}
            onClick={() => setSelectedMarker("pickup")}
          />
        )}

        {/* Delivery marker */}
        {delivery && delivery.length === 2 && delivery[0] !== 0 && (
          <Marker
            position={{ lat: delivery[1], lng: delivery[0] }}
            icon={markerIcons.delivery}
            onClick={() => setSelectedMarker("delivery")}
          />
        )}

        {/* Current location marker */}
        {current && current.length === 2 && (
          <Marker
            position={{ lat: current[1], lng: current[0] }}
            icon={markerIcons.current}
            onClick={() => setSelectedMarker("current")}
          />
        )}

        {/* Selected location marker (for location selection) */}
        {!readOnly && selectedLocation && (
          <Marker
            position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
          />
        )}

        {/* Route polyline between pickup and delivery */}
        {pickup && delivery && pickup.length === 2 && delivery.length === 2 && (
          <Polyline
            path={[
              { lat: pickup[1], lng: pickup[0] },
              { lat: delivery[1], lng: delivery[0] },
            ]}
            options={{
              strokeColor: "#4285F4",
              strokeOpacity: 0.8,
              strokeWeight: 3,
            }}
          />
        )}

        {/* Info window for markers */}
        {selectedMarker && (
          <InfoWindow
            position={
              selectedMarker === "pickup"
                ? { lat: pickup[1], lng: pickup[0] }
                : selectedMarker === "delivery"
                ? { lat: delivery[1], lng: delivery[0] }
                : { lat: current[1], lng: current[0] }
            }
            onCloseClick={() => setSelectedMarker(null)}
          >
            <div className="p-2">
              <p className="font-medium">
                {selectedMarker === "pickup"
                  ? "Pickup Location"
                  : selectedMarker === "delivery"
                  ? "Delivery Location"
                  : "Current Location"}
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Search and selection UI (for non-read-only mode) */}
      {!readOnly && (
        <div className="absolute inset-x-0 top-0 p-3">
          <div className="rounded-md bg-white shadow-lg">
            <div className="flex items-center p-2">
              <input
                type="text"
                value={searchAddress}
                onChange={(e) => setSearchAddress(e.target.value)}
                onKeyPress={handleSearchKeyPress}
                placeholder="Search for an address"
                className="w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
              />
              <button
                onClick={handleAddressSearch}
                className="ml-2 rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
              >
                Search
              </button>
            </div>

            {selectedLocation && (
              <div className="border-t border-gray-200 p-3">
                <p className="mb-2 text-sm text-gray-600">Selected location:</p>
                <p className="mb-3 text-sm">{selectedLocation.address}</p>
                <button
                  onClick={handleLocationSelect}
                  className="w-full rounded-md bg-green-500 px-4 py-2 text-white hover:bg-green-600"
                >
                  Confirm Location
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
