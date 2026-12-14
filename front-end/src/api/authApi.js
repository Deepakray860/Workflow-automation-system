import apiClient from "./axios";

export const login = async (credentials) => {
  return apiClient.post("/auth/login", credentials);
};

export const register = async (userData) => {
  return apiClient.post("/auth/register", userData);
};

export const logout = async () => {
  return apiClient.post("/auth/logout");
};

export const getProfile = async () => {
  return apiClient.get("/auth/profile");
};

export const refreshToken = async () => {
  return apiClient.post("/auth/refresh-token");
};

// Alias, so any file importing getCurrentUser also works
export const getCurrentUser = getProfile;