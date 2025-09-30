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
  passenger: z
    .number()
    .positive({ message: "Passenger must be a positive number" }),
});

export type RideSchemaType = z.infer<typeof RideSchema>;
