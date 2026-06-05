import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

export const getServerHealth = async () => {
  const response = await fetch("http://localhost:8000/api/servers/all");

  return await response.json();
};

export const getPowerStatus = async () => {
  const response = await api.get("/power-status");
  return response.data;
};

export const getPrediction = async () => {
  const response = await api.get("/prediction");
  return response.data;
};

export const getAlerts = async () => {
  const response = await api.get("/alerts");
  return response.data;
};

export const getReports = async () => {
  const response = await api.get("/reports");
  return response.data;
};

export const updateThresholds = async (settingsData) => {
  const response = await api.post("/settings/thresholds", settingsData);
  return response.data;
};

export const getLiveServers = async () => {
  const response = await axios.get("http://localhost:8000/api/servers/all");

  return response.data;
};

export const getLanDevices = async () => {
  const response = await fetch("http://localhost:8000/api/lan/scan");

  return await response.json();
};

export default api;
