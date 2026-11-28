import { z } from "zod";
export const deleteAccountSchema = z.object({
  password: z
    .string()
    .min(1, { message: "Password is required to confirm deletion" }),
});
export type DeleteAccountSchema = z.infer<typeof deleteAccountSchema>;
