import { z } from "zod/v3";

export const InviteUserSchema = z.object({
  driver: z.number().positive("Driver ID must be a positive number"),
  vehicle_id: z.string().nonempty("Vehicle ID is required"),
  fullname: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  role: z.string().nonempty("Role is required"),
  government_id_card: z.any({ message: "Government ID card is required" }),
  letter_of_authorization: z.any({
    message: "Letter of authorization is required",
  }),
});

export type InviteUserSchemaType = z.infer<typeof InviteUserSchema>;
