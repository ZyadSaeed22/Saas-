import {
  Map,
  Package,
  PackageOpen,
  Plus,
  Settings,
  Truck,
  User,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinks = [
   
 {
      title: "Shipments",
      path: "/dashboard/shipments",
      icon: <Package className="h-5 w-5" />,
      exact: false,
      roles: ["shipper", "carrier", "admin"],
    },
    {
      title: "Create Shipment",
      path: "/dashboard/create",
      icon: <Plus className="h-5 w-5" />,
      exact: false,
      roles: ["shipper"],
    },
    {
      title: "Map View",
      path: "/dashboard/map",
      icon: <Map className="h-5 w-5" />,
      exact: false,
      roles: ["shipper", "carrier", "admin"],
    },
    {
      title: "Track Deliveries",
      path: "/dashboard/tracking",
      icon: <Truck className="h-5 w-5" />,
      exact: false,
      roles: ["carrier"],
    },
    {
      title: "Users",
      path: "/dashboard/users",
      icon: <User className="h-5 w-5" />,
      exact: false,
      roles: ["admin"],
    },
    {
      title: "Settings",
      path: "/dashboard/settings",
      icon: <Settings className="h-5 w-5" />,
      exact: false,
      roles: ["shipper", "carrier", "admin"],
    },
  ];

  // Filter nav links based on user role
  const filteredNavLinks = navLinks.filter((link) =>
    link.roles.includes(user?.role)
  );

  return (
    <aside className="bg-gray-900 text-white w-64 h-full flex flex-col shadow-xl">
      <div className="p-4 border-b border-gray-800 h-16 flex items-center">
        <div className="flex items-center">
          <PackageOpen className="h-8 w-8 text-white" />
          <span className="ml-2 text-lg font-bold tracking-wide">Shipment System</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-3">
        <nav className="px-2 space-y-1">
          {filteredNavLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.exact}
              className={({ isActive }) =>
                `flex items-center px-4 py-2 transition duration-200 rounded-lg font-medium ${
                  isActive
                    ? "bg-gray-800 text-white shadow"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              <div className="mr-3">{link.icon}</div>
              <span className="text-sm">{link.title}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-800">
        <div className="text-xs text-gray-400 mb-2 text-center">
          Logged in as{" "}
          <span className="font-semibold text-white">
            {user?.role || "User"}
          </span>
        </div>
      </div>
    </aside>
  );
}
