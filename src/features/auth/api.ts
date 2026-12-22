import API from "../../api/client";
import type { LoginRequest } from "../../types/loginDto";
import type {
  RegisterRequest,
  RegisterResponse,
} from "../../types/registerDtos";
import type { UserProfileDTO } from "../../types/userProfile";

type ApiResponse = {
  message: string;
  status: boolean;
};

export const signup = async (
  request: RegisterRequest,
): Promise<RegisterResponse> => {
  const response = await API.post<RegisterResponse>(
    `/api/auth/signup`,
    request,
  );
  return response.data;
};

export const login = async (request: LoginRequest): Promise<UserProfileDTO> => {
  const response = await API.post<UserProfileDTO>(`/api/auth/login`, request);
  return response.data;
};

export const activateAccount = async (token: string): Promise<ApiResponse> => {
  const response = await API.put(`/api/auth/account/${token}`);
  return response.data;
};

export const resendActivation = async (request: {
  email: string;
}): Promise<ApiResponse> => {
  const response = await API.post("/api/auth/account", request);
  return response.data;
};

export const forgotPassword = async (request: {
  email: string;
}): Promise<ApiResponse> => {
  const response = await API.post("/api/auth/forgot-password", request);
  return response.data;
};

export const resetPassword = async (request: {
  resetToken: string;
  password: string;
}): Promise<ApiResponse> => {
  const response = await API.post("/api/auth/reset-password", request);
  return response.data;
};
