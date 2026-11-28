import z from "zod";
export const bioSectionFormSchema = z.object({
  title: z
    .string()
    .min(3, "minimum 3 characters")
    .max(40, "maximum 40 characters"),
  subtitle: z.string().max(50, "maximum 50 characters").or(z.literal("")),
  body: z
    .string()
    .min(50, "minimum 50 characters")
    .max(1000, "maximum 1000 characters"),
  posterFile: z.instanceof(File).nullable(),
  deletePosterFile: z.boolean().optional(),
  isEdit: z.boolean().optional(),
});
export type BioSectionFormSchema = z.infer<typeof bioSectionFormSchema>;
