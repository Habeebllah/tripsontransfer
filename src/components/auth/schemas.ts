import { z } from "zod"; // Corrected import from 'zod/v3' to 'zod'

export const AuthSchema = z.object({
  countryCode: z.string().optional(),
});

export const EmailSignUpSchema = z.object({
  email: z.string().email("Invalid email address").nonempty("Email is required"),
});

export const PhoneSignUpSchema = z.object({
  countryCode: z.string().optional(), // Added countryCode back for phone sign-up
  phoneNumber: z.string().nonempty("Phone number is required"),
});

export const OtpVerificationSchema = z.object({
  otp: z
    .string()
    .nonempty("OTP is required")
    .min(6, "OTP must be 6 digits")
    .max(6, "OTP must be 6 digits"),
});

export type AuthSchemaType = z.infer<typeof AuthSchema>;
export type EmailSignUpSchemaType = z.infer<typeof EmailSignUpSchema>;
export type PhoneSignUpSchemaType = z.infer<typeof PhoneSignUpSchema>;
export type OtpVerificationSchemaType = z.infer<typeof OtpVerificationSchema>;
