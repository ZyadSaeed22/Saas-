import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full border-4 border-t-4 border-blue-500 h-12 w-12"></div>
      </div>
    );
  }

  // Only redirect to login if we're done loading and there's no user
  if (!loading && !user) {
    return <Navigate to="/login" />;
  }

  return children;
}
