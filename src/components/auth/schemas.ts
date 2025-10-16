import { z } from "zod/v3";

export const AuthSchema = z.object({
  countryCode: z.string().optional(),
  email: z.string().optional(),
  phoneNumber: z.string().optional(),
  otp: z
    .string()
    .nonempty("OTP is required")
    .min(6, "OTP must be 6 digits")
    .max(6, "OTP must be 6 digits"),
});

export type AuthSchemaType = z.infer<typeof AuthSchema>;
