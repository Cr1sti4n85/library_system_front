export type UserProfileDTO = {
  id: number;
  email: string;
  phone: string | null;
  fullName: string;
  profileImage: string | null;
  role: "ROLE_USER" | "ROLE_ADMIN";
  authProvider: "LOCAL" | "GOOGLE";
  isActive: boolean;
  lastLogin: string;
};

export type UpdateProfileRequest = {
  fullName: string;
  email: string;
  phone: string | null;
  profileImage: string | null;
};
