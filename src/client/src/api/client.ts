import axios from 'axios';
import type { AxiosError, InternalAxiosRequestConfig } from 'axios';

/**
 * Axios instance pre-configured for the TaskFlow API.
 * In dev, Vite proxies /api → localhost:3000.
 * In prod, same origin serves both.
 */
export const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15_000,
});

// ── Token management ──────────────────────────────────────────────

let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

// Attach token to every request
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// ── Response envelope unwrapper ───────────────────────────────────

/**
 * All API responses follow { data, error, meta }.
 * This interceptor unwraps `data` on success and normalises errors.
 */
api.interceptors.response.use(
  (response) => {
    // Unwrap the envelope — callers get the inner `data` directly
    if (response.data && 'data' in response.data) {
      response.data = response.data.data;
    }
    return response;
  },
  (error: AxiosError<{ error: string; code?: string }>) => {
    // Normalise error shape
    const status = error.response?.status;
    const body = error.response?.data;

    const apiError = {
      status: status ?? 0,
      message: body?.error ?? error.message ?? 'Network error',
      code: body?.code ?? 'UNKNOWN',
    };

    // 401 → could trigger silent refresh (wired up in AuthContext)
    return Promise.reject(apiError);
  },
);

// ── Typed helpers ─────────────────────────────────────────────────

export interface ApiError {
  status: number;
  message: string;
  code: string;
}

export function isApiError(err: unknown): err is ApiError {
  return (
    typeof err === 'object' &&
    err !== null &&
    'status' in err &&
    'message' in err
  );
}
