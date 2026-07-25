import axios from 'axios';

// On an iOS Simulator, localhost reaches the Mac running Spring Boot. On a
// physical iPhone, set VITE_API_BASE_URL to your computer's LAN address, e.g.
// http://192.168.1.25:8080/api before building the app.
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: apiBaseUrl
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('parking_token');
  if (token && token !== 'undefined' && token !== 'null') {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
