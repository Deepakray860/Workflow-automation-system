import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor: token har request ke saath bhejo
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: seedha body (response.data) return karta hai
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const data = error.response?.data;

    // Backend "msg" bhejta hai, "message" bhi support karo
    const message =
      data?.msg ||
      data?.message ||
      error.message ||
      "Something went wrong";

    if (data && typeof data === "object") {
      data.message = message;
    }

    error.message = message;

    return Promise.reject(error);
  }
);

export default apiClient;
