import { z } from "zod/v3";

export const AgentSchema = z.object({
  companyName: z.string().min(1, { message: "Company name required" }),
  quantity: z
    .number()
    .positive({ message: "Quantity must be a positive number" }),
});

export type AgentSchemaType = z.infer<typeof AgentSchema>;
