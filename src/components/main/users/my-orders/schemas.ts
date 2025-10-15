import { z } from "zod/v3";

export const AdditionalInfoSchema = z.object({
  flightNumber: z.string().optional(),
  nameOnSign: z.string().optional(),
  additionalComment: z.string().optional(),
});

export const TripActionSchema = z.object({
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

export const ShareExperienceSchema = z.object({
  rating: z.number().min(1, "Please provide a rating").max(5),
  comments: z.string().optional(),
});

export type AdditionalInfoSchemaType = z.infer<typeof AdditionalInfoSchema>;
export type ShareExperienceSchemaType = z.infer<typeof ShareExperienceSchema>;
export type TripActionSchemaType = z.infer<typeof TripActionSchema>;
