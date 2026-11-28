import z from "zod";
export const updateEmailSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});
export type UpdateEmailSchema = z.infer<typeof updateEmailSchema>;
