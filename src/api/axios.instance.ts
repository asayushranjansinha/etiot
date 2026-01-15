import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

/**
 * Token key for localStorage
 */
const TOKEN_KEY = "bpcl_access_token";

/**
 * Get access token from localStorage
 */
export const getAccessToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * Set access token in localStorage
 */
export const setAccessToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

/**
 * Remove access token from localStorage
 */
export const removeAccessToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};

/**
 * Axios instance configured for BPCL API
 */
const axiosInstance = axios.create({
  baseURL: "/api", // Mock base URL
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor - adds auth token to requests
 */
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - handles auth errors
 */
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear storage and redirect
      removeAccessToken();
      localStorage.removeItem("bpcl_user");
      // Redirect to login (handled by auth state change)
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
