import { z } from "zod/v3";

export const RideSchema = z.object({
  from: z.string().min(1, { message: "Address, airport, hotel required" }),
  to: z.string().min(1, { message: "Address, airport, hotel required" }),
  pickup: z.date(),
  time: z.string().min(1, { message: "pickup time required" }),
  return: z
    .array(
      z.object({
        date: z.date({ required_error: "Return date required" }).optional(),
        time: z.string({ required_error: "Return time required" }),
      }),
    )
    .optional(),
  adult: z.number().positive({ message: "Adult must be a positive number" }),
  kids: z.number().positive({ message: "kids must be a positive number" }),
  luggage: z
    .number()
    .positive({ message: "Luggage must be a positive number" }),
});

export const HourSchema = z.object({
  from: z.string().min(1, { message: "Address, airport, hotel required" }),
  pickup: z.date(),
  time: z.string().min(1, { message: "pickup time required" }),
  rideEndsDate: z.date({ required_error: "Ride ends date required" }),
  rideEndsTime: z.string().min(1, { message: "Ride ends time required" }),
  duration: z.string().min(1, { message: "Duration required" }),
  adult: z.number().min(1, { message: "Adult must be at least 1" }),
  kids: z.number().min(0, { message: "Kids must be a positive number" }),
  luggage: z.number().min(0, { message: "Luggage must be a positive number" }),
});

export const DeliverySchema = z.object({
  from: z.string().min(1, { message: "Address, airport, hotel required" }),
  to: z.string().min(1, { message: "Address, airport, hotel required" }),
  pickup: z.date(),
  time: z.string().min(1, { message: "pickup time required" }),
  comment: z.string().optional(),
  deliveryType: z.string().min(1, { message: "Delivery type required" }),
});

export type RideSchemaType = z.infer<typeof RideSchema>;
export type HourSchemaType = z.infer<typeof HourSchema>;
export type DeliverySchemaType = z.infer<typeof DeliverySchema>;
