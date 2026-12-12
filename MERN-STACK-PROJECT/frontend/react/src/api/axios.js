import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // change 5000 to your backend port
});

// If you store the JWT after login, attach it to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;