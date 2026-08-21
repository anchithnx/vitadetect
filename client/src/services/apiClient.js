import axios from 'axios';

// Central Axios instance. All service modules should import this
// rather than calling axios directly, so base URL / auth / interceptors
// stay in one place.
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
  headers: {
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = window.localStorage?.getItem('nutrivision_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized error normalization so components can rely on
    // error.message / error.status regardless of failure source.
    const status = error.response?.status;
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong while talking to the server.';
    return Promise.reject({ status, message, original: error });
  }
);

export default apiClient;
