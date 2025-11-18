import z from "zod/v3";

export const OfferActionSchema = z.object({
  reason: z.enum(
    [
      "Testing the app",
      "No suitable vehicle",
      "Requirement changed",
      "Found a better price",
      "Wrong pick-up or drop-off location",
      "Incorrect date",
    ],
    {
      message: "Required",
    },
  ),
});

export type OfferActionSchemaType = z.infer<typeof OfferActionSchema>;
