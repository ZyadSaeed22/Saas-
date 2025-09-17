import api from "./api";

export const login = async (email, password) => {
  try {
    const response = await api.post("/auth/login", { email, password });
    const { token, user } = response.data;

    // Store token and user data in localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return { user, token };
  } catch (error) {
    throw error.response?.data?.error || "Login failed";
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post("/auth/register", userData);
    const { token, user } = response.data;

    // Store token and user data in localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return { user, token };
  } catch (error) {
    throw error.response?.data?.error || "Registration failed";
  }
};

export const registerAdmin = async (userData) => {
  try {
    const response = await api.post("/auth/register-admin", userData);
    const { token, user } = response.data;

    // Store token and user data in localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return { user, token };
  } catch (error) {
    throw error.response?.data?.error || "Admin registration failed";
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await api.get("/auth/me");
    return response.data.user;
  } catch (error) {
    throw error.response?.data?.error || "Failed to get user";
  }
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const getStoredUser = () => {
  const userJson = localStorage.getItem("user");
  if (userJson) {
    try {
      return JSON.parse(userJson);
    } catch (e) {
      return null;
    }
  }
  return null;
};

export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  const user = getStoredUser();
  return !!(token && user);
};

export const getToken = () => {
  return localStorage.getItem("token");
};
