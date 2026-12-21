import type {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  CreateAxiosDefaults,
} from "axios";
import axios from "axios";
import queryClient from "../config/queryClient";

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
  (response) => response, //in case of success we return response.data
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
        window.location.href = "/auth";
      }
    }

    return Promise.reject({ status, ...data });
  },
);

export default API;
