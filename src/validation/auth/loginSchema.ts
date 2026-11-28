import { z } from "zod";
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/;
export const loginSchema = z.object({
  email: z.email("this is not a valid email").min(1, {
    message: "email is required",
  }),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(50, "Password is too long")
    .regex(
      passwordRegex,
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
    ),
});
export type LoginSchema = z.infer<typeof loginSchema>;
