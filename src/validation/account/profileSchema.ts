import { z } from "zod";
export const profileSchema = z.object({
  firstName: z
    .string()
    .min(3, "minimum 3 characters")
    .max(20, "maximum 20 characters"),
  lastName: z
    .string()
    .min(3, "minimum 3 characters")
    .max(20, "maximum 20 characters"),
  avatar: z.instanceof(File).nullable(),
  deleteAvatar: z.boolean().optional(),
  isEdit: z.boolean().optional(),
});
export type ProfileSchema = z.infer<typeof profileSchema>;
