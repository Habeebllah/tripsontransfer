import { z } from "zod/v3";

export const AccountInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(1, "Phone number is required"),
  profile_picture: z.any().optional(),
  residentialAddress: z.string().min(1, "Residential address is required"),
});

export const VerifyPhoneSchema = z.object({
  phone: z.string().min(1, "Phone number is required"),
  otp: z
    .string()
    .nonempty("OTP is required")
    .min(6, "OTP must be 6 digits")
    .max(6, "OTP must be 6 digits"),
});

export const PassengerNotificationSchema = z.object({
  newOfferFromCarriers: z.boolean(),
  newAndSpecial: z.boolean(),
});

export const CarrierNotificationSchema = z.object({
  newRideRequestViaPush: z.boolean(),
  newRideRequestViaEmail: z.boolean(),
  newRideRequestViaSMS: z.boolean(),
  newRideRequestNearBy: z.boolean(),
});

export type AccountInfoSchemaType = z.infer<typeof AccountInfoSchema>;
export type VerifyPhoneSchemaType = z.infer<typeof VerifyPhoneSchema>;
export type CarrierNotificationSchemaType = z.infer<
  typeof CarrierNotificationSchema
>;
export type PassengerNotificationSchemaType = z.infer<
  typeof PassengerNotificationSchema
>;
