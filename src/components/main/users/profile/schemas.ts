import { z } from "zod/v3";

export const AccountInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(1, "Phone number is required"),
  profile_picture: z.any().optional(),
});

export const PassengerNotificationSchema = z.object({
  newOfferFromCarriers: z.boolean(),
  newAndSpecial: z.boolean(),
});

export const CarrierNotificationSchema = z.object({
  newRideRequestViaPush: z.boolean(),
  newRideRequestViaEmail: z.boolean(),
  newRideRequestNearBy: z.boolean(),
});

export type AccountInfoSchemaType = z.infer<typeof AccountInfoSchema>;
export type CarrierNotificationSchemaType = z.infer<
  typeof CarrierNotificationSchema
>;
export type PassengerNotificationSchemaType = z.infer<
  typeof PassengerNotificationSchema
>;
