import z from "zod";
import type { UpdateProfileRequest } from "../types/userProfile";

export const updateUserSchema = z.object({
  fullName: z.string().trim().min(2, { error: "El nombre es muy corto" }),
  email: z.email({ error: "Correo electrónico no válido" }),
  phone: z.nullish(
    z.string().regex(/^\d{9}$/, { error: "Número de teléfono no válido" }),
  ),
  profileImage: z.nullish(z.url({ error: "URL de imagen no válida" })),
});

export const parseUpdatedUser = (request: UpdateProfileRequest) => {
  const parsed = updateUserSchema.safeParse(request);
  if (!parsed.success) {
    return {
      error: true,
      errors: parsed.error.issues,
    };
  }
  return {
    error: false,
  };
};

export type User = z.infer<typeof updateUserSchema>;
