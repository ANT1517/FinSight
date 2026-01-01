import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000", // backend
});

export const uploadCSV = (data) => api.post("/api/upload", data);
export const forecast = (data) => api.post("/api/forecast", data);
export const monteCarlo = (data) => api.post("/api/monte-carlo", data);
export const optimize = (data) => api.post("/api/optimize", data);

export default api;
