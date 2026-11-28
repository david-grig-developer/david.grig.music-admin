import z from "zod";
export const videoFormSchema = z
  .object({
    title: z
      .string()
      .min(3, "minimum 3 characters")
      .max(30, "maximum 30 characters"),
    subtitle: z.string().max(40, "maximum 40 characters").or(z.literal("")),
    file: z.instanceof(File, { message: "Video file is required" }).nullable(),
    posterFile: z.instanceof(File).nullable(),
    deletePosterFile: z.boolean().optional(),
    isEdit: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.isEdit && !data.file) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Video file is required",
        path: ["file"],
      });
    }
  });
export type VideoFormSchema = z.infer<typeof videoFormSchema>;
