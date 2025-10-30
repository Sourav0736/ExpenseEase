import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",//axios used to connect the frontend with the backend
});


// Attach token automatically if present
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
