import z from "zod";
export const imageFormSchema = z
  .object({
    title: z
      .string()
      .min(3, "minimum 3 characters")
      .max(30, "maximum 30 characters"),
    subtitle: z.string().max(40, "maximum 40 characters").or(z.literal("")),
    file: z.instanceof(File, { message: "Image file is required" }).nullable(),
    isEdit: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.isEdit && !data.file) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Image file is required",
        path: ["file"],
      });
    }
  });
export type ImageFormSchema = z.infer<typeof imageFormSchema>;
