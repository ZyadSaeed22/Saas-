import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import CreateShipment from "./pages/Dashboard/CreateShipment";
import DashboardLayout from "./pages/Dashboard/DashboardLayout";
import Settings from "./pages/Dashboard/Settings";
import ShipmentDetails from "./pages/Dashboard/ShipmentDetails";
import ShipmentsList from "./pages/Dashboard/ShipmentsList";
import TrackDeliveries from "./pages/Dashboard/TrackDeliveries";
import Users from "./pages/Dashboard/Users";
import MapPage from "./pages/Map/MapPage";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard Layout (Protected) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ShipmentsList />} />
          <Route path="shipments" element={<ShipmentsList />} />
          <Route path="create" element={<CreateShipment />} />
          <Route path="shipments/:id" element={<ShipmentDetails />} />
          <Route path="map" element={<MapPage />} />
          <Route path="tracking" element={<TrackDeliveries />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </AuthProvider>
  );
}
