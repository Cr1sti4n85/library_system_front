import API from "../../api/client";
import type { UserProfileDTO } from "../../types/userProfile";
import type { LoginRequest } from "./hooks/useLogin";

export const login = async (request: LoginRequest): Promise<UserProfileDTO> => {
  const response = await API.post<UserProfileDTO>(`/api/auth/login`, request);
  return response.data;
};
