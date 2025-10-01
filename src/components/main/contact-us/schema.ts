import { z } from "zod/v3";

export const ContactSchema = z.object({
  fullName: z.string().min(1, { message: "Full name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  message: z.string().min(1, { message: "Message is required" }),
});

export type ContactSchemaType = z.infer<typeof ContactSchema>;
