import { z } from "zod";
export const participantSchema = z.object({
  _id: z.string().optional(),
  fullName: z.string().min(2, "Name is too short").max(50, "Name is too long"),
  role: z.string().min(2, "Role is required"),
  isLeader: z.boolean().optional(),
  avatar: z.instanceof(File).nullable(),
  serverAvatarURL: z.url().optional(),
  deleteAvatar: z.boolean().optional(),
});
export const participantsSchema = z.array(participantSchema);
export const eventFormSchema = z.object({
  title: z
    .string("Title is required")
    .min(3, "Title must be at least 3 characters long")
    .max(100, "Title cannot exceed 100 characters"),
  subtitle: z
    .string()
    .max(200, "Subtitle cannot exceed 200 characters")
    .optional()
    .or(z.literal("")),
  date: z
    .unknown()
    .refine(
      (val) =>
        val instanceof Date || (typeof val === "string" && val.trim() !== ""),
      { message: "Date is required" },
    ),
  time: z
    .unknown()
    .refine(
      (val) =>
        val instanceof Date || (typeof val === "string" && val.trim() !== ""),
      { message: "Time is required" },
    ),
  place: z
    .string("Place is required")
    .min(3, "Place must be at least 3 characters long")
    .max(40, "Place cannot exceed 40 characters"),
  city: z
    .string("City is required")
    .min(3, "City must be at least 3 characters long")
    .max(40, "City cannot exceed 40 characters"),
  country: z
    .string("Country is required")
    .min(3, "Country must be at least 3 characters long")
    .max(40, "Country cannot exceed 40 characters"),
  location: z
    .string("Location is required")
    .min(3, "Location must be at least 3 characters long")
    .max(40, "Location cannot exceed 40 characters"),
  posterFile: z
    .custom<File | null | undefined>()
    .refine(
      (file) => !file || file.size <= 5 * 1024 * 1024,
      "Max file size is 5MB",
    )
    .refine(
      (file) =>
        !file || ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "Only JPG, PNG, and WEBP formats are allowed",
    )
    .optional(),
  deletePosterFile: z.boolean().optional(),
  participants: z.array(participantSchema),
  isEdit: z.boolean().optional(),
});
export type ParticipantSchema = z.infer<typeof participantSchema>;
export type ParticipantsSchema = z.infer<typeof participantsSchema>;
export type EventFormSchema = z.infer<typeof eventFormSchema>;
