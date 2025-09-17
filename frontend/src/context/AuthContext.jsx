import { createContext, useEffect, useState } from "react";
import * as authService from "../services/authService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // On mount, check if user is already logged in
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedUser = authService.getStoredUser();
        const token = localStorage.getItem("token");

        if (authService.isAuthenticated()) {
          // First, set the user from localStorage to avoid redirect
          setUser(storedUser);

          // Then try to verify the token in the background
          try {
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
          } catch (error) {
            console.warn(
              "Token verification failed, but keeping user logged in:",
              error
            );
            // Don't logout immediately, let the API interceptor handle it
          }
        }
      } catch (error) {
        console.error("Authentication initialization error:", error);
        // Only logout if there's no stored user at all
        if (!authService.getStoredUser()) {
          authService.logout();
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      const { user } = await authService.login(email, password);
      setUser(user);
      return user;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  const register = async (userData) => {
    setError(null);
    try {
      const { user } = await authService.register(userData);
      setUser(user);
      return user;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  const registerAdmin = async (userData) => {
    setError(null);
    try {
      const { user } = await authService.registerAdmin(userData);
      setUser(user);
      return user;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        registerAdmin,
        loading,
        error,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
