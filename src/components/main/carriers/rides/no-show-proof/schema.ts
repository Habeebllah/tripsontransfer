import { z } from "zod";

export const PassengerNoShowProofSchema = z.object({
  proofPhotos: z
    .array(z.string())
    .min(1, { message: "Upload at least one picture." }),
});

export type PassengerNoShowProofFormValues = z.infer<
  typeof PassengerNoShowProofSchema
>;
