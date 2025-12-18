import z from "zod/v3";

export const OfferActionSchema = z.object({
  reason: z.string().nonempty("Reason is required")
});

export type OfferActionSchemaType = z.infer<typeof OfferActionSchema>;
