import { z } from "zod";
export const socialFormSchema = z.object({
  name: z.string().min(1, { message: "Social network name cannot be empty" }),
  url: z.string().url({ message: "Invalid URL format" }),
  isAvailable: z.boolean(),
});
export type SocialFormSchema = z.infer<typeof socialFormSchema>;
