export type RegisterRequest = {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
};

export type RegisterResponse = {
  message: string;
  status: number;
};
