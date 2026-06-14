import axios, {
  AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';
import { STORAGE_KEYS } from '@/utils/constants';

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  'https://taskflow-api-yq85.onrender.com';

/**
 * Central Axios instance. All app requests go through here so the request
 * interceptor can attach the JWT and the response interceptor can react to
 * auth failures uniformly.
 */
export const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

export function getStoredToken(): string | null {
  return localStorage.getItem(STORAGE_KEYS.token);
}

// ---- Request interceptor: attach bearer token ------------------------------
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- Response interceptor: normalize errors + handle 401 -------------------
type UnauthorizedHandler = () => void;
let onUnauthorized: UnauthorizedHandler | null = null;

/** Registered by the auth store so the API layer can trigger a clean logout. */
export function setUnauthorizedHandler(handler: UnauthorizedHandler) {
  onUnauthorized = handler;
}

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    // A 401 anywhere except the auth endpoints means the session is stale.
    const url = error.config?.url ?? '';
    const isAuthRoute = url.includes('/auth/');
    if (status === 401 && !isAuthRoute) {
      onUnauthorized?.();
    }
    return Promise.reject(error);
  },
);

/** Extract a human-readable message from an unknown error. */
export function getApiErrorMessage(
  error: unknown,
  fallback = 'Algo deu errado. Tente novamente.',
): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'A requisição expirou. Verifique sua conexão e tente novamente.';
    }
    if (error.message === 'Network Error') {
      return 'Falha de conexão com o servidor. Tente novamente em instantes.';
    }
    const data = error.response?.data as
      | { message?: string; error?: string; errors?: unknown }
      | undefined;
    if (data?.message) return data.message;
    if (data?.error) return data.error;
    if (Array.isArray(data?.errors) && data.errors.length > 0) {
      const first = data.errors[0];
      if (typeof first === 'string') return first;
      if (first && typeof first === 'object' && 'message' in first) {
        return String((first as { message: unknown }).message);
      }
    }
    if (error.response?.status === 401) {
      return 'Credenciais inválidas. Verifique e tente novamente.';
    }
  }
  return fallback;
}
