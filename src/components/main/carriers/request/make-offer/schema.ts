import z from "zod/v3";

export const MakeOfferSchema = z.object({
  validFor: z.string().min(1, { message: "Please select a valid time." }),
  selectedVehicle: z.string().min(1, { message: "Please select a vehicle." }),
  selectedDriver: z.string().min(1, { message: "Please select a driver." }),
  price: z.string().min(1, { message: "Price is required." }),
  price2: z.string().optional(),
  features: z.array(z.string()),
});
export type MakeOfferSchemaType = z.infer<typeof MakeOfferSchema>;
