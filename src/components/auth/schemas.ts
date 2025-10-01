import { z } from "zod/v3";

export const EnterOTPSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  otp: z
    .string()
    .nonempty("OTP is required")
    .min(6, "OTP must be 6 digits")
    .max(6, "OTP must be 6 digits"),
});

export type EnterOTPSchemaType = z.infer<typeof EnterOTPSchema>;
