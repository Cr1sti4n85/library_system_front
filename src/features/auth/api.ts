import API from "../../api/client";
import type { UserProfileDTO } from "../../types/userProfile";
import type { LoginRequest } from "./hooks/useLogin";

export const login = async (request: LoginRequest): Promise<UserProfileDTO> => {
  const response = await API.post<UserProfileDTO>(`/api/auth/login`, request);
  return response.data;
};

export const activateAccount = async (token: string): Promise<void> => {
  const response = await API.put(`/api/auth/account/${token}`);
  return response.data;
};

export const resendActivation = async (request: {
  email: string;
}): Promise<void> => {
  const response = await API.post("/api/auth/account", request);
  return response.data;
};
