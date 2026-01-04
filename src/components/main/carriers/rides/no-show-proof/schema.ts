import { z } from "zod";

export const PassengerNoShowProofSchema = z.object({
  arrival_time: z.string().min(1, { message: "Arrival time is required" }),
  waiting_duration_minutes: z.coerce
    .number()
    .min(1, { message: "Waiting duration is required" }),
  multiple_phone_attempts: z.boolean().default(false),
  phone_attempts_count: z.coerce.number().default(0),
  sent_inapp_message: z.boolean().default(false),
  physically_present: z.boolean().default(false),
  no_response_from_passenger: z.boolean().default(false),
  vehicle_plate: z.string().min(1, { message: "Vehicle plate is required" }),
  vehicle_name: z.string().optional().default(""),
  driver_license_id: z
    .string()
    .min(1, { message: "Driver ID is required" }),
  additional_notes: z.string().optional().default(""),
  driver_name: z.string().min(1, { message: "Driver name is required" }),
  arrival_proof: z.string().min(1, { message: "Arrival proof is required" }),
  waiting_proof: z.string().min(1, { message: "Waiting proof is required" }),
  communication_proof: z.string().min(1, { message: "Communication proof is required" }),
  location_proof: z.string().min(1, { message: "Location proof is required" }),
  additional_proof: z.string().optional(),
});

export type PassengerNoShowProofFormValues = z.infer<
  typeof PassengerNoShowProofSchema
>;
