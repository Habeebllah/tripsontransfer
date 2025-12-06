import z from "zod/v3";

export const MakeOfferSchema = z.object({
  ride_offer_request: z.number().positive(),
  offer_validity: z.string().min(1, { message: "Please select a valid time." }),
  carrier_vehicle: z.string().min(1, { message: "Please select a vehicle." }),
  carrier_vehicle_driver: z
    .string()
    .min(1, { message: "Please select a driver." }),
  offer_price: z.string().min(1, { message: "Price is required." }),
  price2: z.string().optional(),
  has_wifi: z.boolean().optional(),
  has_ac: z.boolean().optional(),
  has_charger: z.boolean().optional(),
  has_armored: z.boolean().optional(),
  has_water: z.boolean().optional(),
  has_disabled: z.boolean().optional(),
});
export type MakeOfferSchemaType = z.infer<typeof MakeOfferSchema>;
