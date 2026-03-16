import axios from 'axios';

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'https://expes-tracker.test';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete api.defaults.headers.common.Authorization;
};

export const getApiBaseUrl = () => API_BASE_URL;
