import { z } from "zod/v3";

export const AdditionalInfoSchema = z.object({
  flightNumber: z.string().optional(),
  nameOnSign: z.string().optional(),
  additionalComment: z.string().optional(),
});

export type AdditionalInfoSchemaType = z.infer<typeof AdditionalInfoSchema>;
