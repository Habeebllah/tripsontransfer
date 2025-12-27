import { z } from "zod/v3";

export const InviteUserSchema = z.object({
  driver: z.number().positive("Driver ID must be a positive number"),
  vehicle_id: z.string().nonempty("Vehicle ID is required"),
  fullname: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().nonempty("Phone number is required"),
  role: z.string().nonempty("Role is required"),
  driver_license_front: z
    .any({
      message: "Front of driver license is required",
    })
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= 1_000_000;
      },
      { message: "Image size must be less than 1MB" },
    ),
  driver_license_back: z
    .any({
      message: "Back of driver license is required",
    })
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= 1_000_000;
      },
      { message: "Image size must be less than 1MB" },
    ),
  government_id_card_front: z
    .any({
      message:
        "Vehicle Owner’s Front-view of Government Issued ID Card is required",
    })
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= 1_000_000;
      },
      { message: "Image size must be less than 1MB" },
    ),
  government_id_card_back: z
    .any({
      message:
        "Vehicle Owner’s Back-view of Government Issued ID Card is required",
    })
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= 1_000_000;
      },
      { message: "Image size must be less than 1MB" },
    ),
  letter_of_authorization: z
    .any({
      message: "Letter of authorization is required",
    })
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= 1_000_000;
      },
      { message: "Image size must be less than 1MB" },
    ),
});

export type InviteUserSchemaType = z.infer<typeof InviteUserSchema>;
