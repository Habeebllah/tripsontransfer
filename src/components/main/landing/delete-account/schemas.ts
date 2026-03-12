import { z } from "zod/v3";

export const DeleteAccountSchema = z.object({
  reason: z
    .string()
    .min(10, { message: "Please tell us a bit more (min 10 characters)." }),
  fullName: z.string().min(2, { message: "Name is required." }),
  email: z.string().email({ message: "Enter a valid email address." }),
  username: z.string().min(2, { message: "Username is required." }),
});

export type DeleteAccountSchemaType = z.infer<typeof DeleteAccountSchema>;
