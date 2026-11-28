import { z } from "zod";
const phoneRegex = /^[\d\s()+-]+$/;
export const contactFormSchema = z
  .object({
    type: z.enum(["phone", "email", "address"]),
    value: z.string().min(1, { message: "Value cannot be empty" }),
    label: z.string(),
    link: z.string().optional(),
    isEdit: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === "email") {
      const emailCheck = z.string().email().safeParse(data.value);
      if (!emailCheck.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid email address format",
          path: ["value"],
        });
      }
    }
    if (data.type === "phone") {
      if (!phoneRegex.test(data.value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid phone number format",
          path: ["value"],
        });
      }
    }
  });
export type ContactFormSchema = z.infer<typeof contactFormSchema>;
