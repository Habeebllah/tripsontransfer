import { z } from "zod/v3";

export const BusinessSchema = z.object({
  businessName: z.string().min(1, { message: "Business name required" }),
  quantity: z
    .number()
    .positive({ message: "Quantity must be a positive number" }),
});

export type BusinessSchemaType = z.infer<typeof BusinessSchema>;
