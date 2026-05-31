import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.detail ||
      error.response?.data?.message ||
      error.message ||
      "An unexpected error occurred";
    return Promise.reject(new Error(message));
  }
);

// ── Reports ──────────────────────────────────────────────────────────────────
export const submitReport = async (formData) => {
  const response = await api.post("/api/reports", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const getReports = async (params = {}) => {
  const response = await api.get("/api/reports", { params });
  return response.data;
};

export const getReport = async (reportId) => {
  const response = await api.get(`/api/reports/${reportId}`);
  return response.data;
};

// ── AI Analysis ───────────────────────────────────────────────────────────────
export const analyzeAccident = async (reportId) => {
  const response = await api.post(`/api/analysis/${reportId}`);
  return response.data;
};

export const getAnalysis = async (reportId) => {
  const response = await api.get(`/api/analysis/${reportId}`);
  return response.data;
};

export const analyzeText = async (description, location = null) => {
  const response = await api.post("/api/analysis/quick", {
    description,
    location,
  });
  return response.data;
};

// ── Emergency Services ────────────────────────────────────────────────────────
export const getNearbyServices = async (lat, lng, radius = 10) => {
  const response = await api.get("/api/services/nearby", {
    params: { lat, lng, radius },
  });
  return response.data;
};

// ── Analytics ─────────────────────────────────────────────────────────────────
export const getDashboardStats = async () => {
  const response = await api.get("/api/analytics/dashboard");
  return response.data;
};

export const getSeverityDistribution = async () => {
  const response = await api.get("/api/analytics/severity");
  return response.data;
};

export const getDailyTrends = async (days = 30) => {
  const response = await api.get("/api/analytics/trends/daily", {
    params: { days },
  });
  return response.data;
};

export const getMonthlyTrends = async (months = 12) => {
  const response = await api.get("/api/analytics/trends/monthly", {
    params: { months },
  });
  return response.data;
};

export const getHotspots = async () => {
  const response = await api.get("/api/analytics/hotspots");
  return response.data;
};

export const getAIInsights = async () => {
  const response = await api.get("/api/analytics/insights");
  return response.data;
};

export default api;
