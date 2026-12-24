import type {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  CreateAxiosDefaults,
} from "axios";
import axios from "axios";
import queryClient from "../config/queryClient";
import { LoginError } from "../features/auth/LoginError";

const options: CreateAxiosDefaults = {
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
};

const TokenRefreshClient: AxiosInstance = axios.create(options);
TokenRefreshClient.interceptors.response.use((response) => response);

const API: AxiosInstance = axios.create(options);

API.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const { config, response } = error;
    if (!response) return Promise.reject(error);

    const { data, status } = response as AxiosResponse;
    if (status === 401 && data.type === "UNAUTHORIZED") {
      try {
        await TokenRefreshClient.post("/api/auth/refresh");
        if (config) {
          return TokenRefreshClient(config);
        }
      } catch {
        queryClient.clear();
        localStorage.removeItem("userData");
        window.location.href = "/auth";
      }
    }
    if (data.type === "BAD_CREDENTIALS") {
      return Promise.reject(new LoginError(data.message, data.type));
    }

    return Promise.reject({ status, ...data });
  },
);

export default API;
