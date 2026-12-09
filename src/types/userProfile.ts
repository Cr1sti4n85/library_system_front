export type UserProfileDTO = {
  id: number;
  email: string;
  phone?: string | null;
  fullName: string;
  profileImage?: string | null;
  role: "ROLE_USER" | "ROLE_ADMIN";
  lastLogin: string;
};
