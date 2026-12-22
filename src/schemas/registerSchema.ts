import z from "zod";
import type { RegisterRequest } from "../types/registerDtos";

export const userSchema = z.object({
  fullName: z.string().min(2, { error: "El nombre es muy corto" }),
  email: z.email({ error: "Correo electrónico no válido" }),
  password: z
    .string()
    .min(10, { error: "La contraseña debe tener al menos 8 caracteres" })
    .max(20, { error: "La contraseña debe tener menos de 20 caracteres" })
    .regex(/[0-9]/, {
      error: "La contraseña debe contener al menos un número",
    })
    .regex(/[A-Z]/, {
      error: "La contraseña debe contener al menos una letra mayúscula",
    })
    .regex(/[^a-zA-Z0-9]/, {
      error: "La contraseña debe contener al menos un carácter especial",
    }),
  phone: z.optional(
    z.string().regex(/^\d{9}$/, { error: "Número de teléfono no válido" }),
  ),
});

export const parseRegisteredUser = (request: RegisterRequest) => {
  const parsed = userSchema.safeParse(request);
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

export type User = z.infer<typeof userSchema>;
