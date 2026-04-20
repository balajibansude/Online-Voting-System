import axios from "axios";
import { toast } from "react-hot-toast";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config) => {
  window.dispatchEvent(new CustomEvent("app:loading:start"));
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => {
    window.dispatchEvent(new CustomEvent("app:loading:end"));
    return response;
  },
  (error) => {
    window.dispatchEvent(new CustomEvent("app:loading:end"));
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent("auth:unauthorized"));
    }
    const message = error.response?.data?.message || "Request failed";
    toast.error(message);
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
