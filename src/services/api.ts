import axios from 'axios';
import { store } from '@/store/store';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api', // URL do api-gateway (assumida)
});

api.interceptors.request.use((config) => {
  const token = store.getState().auth.token; // assume que o reducer se chama "auth"
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
