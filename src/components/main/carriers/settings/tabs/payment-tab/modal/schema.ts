import { z } from "zod/v3";

const PayoutMethodEnum = z.enum(["paypal", "payoneer"]);

export const PayoutSchema = z.object({
  payout_method: PayoutMethodEnum,
  payout_account: z
    .string()
    .min(1, "Payout account is required")
    .max(200, "Payout account must not exceed 200 characters"),
  currency: z.string().optional(),
  earnings_ids: z
    .array(z.number().int("Earnings ID must be an integer"))
    .optional(),
});

export type PayoutInput = z.infer<typeof PayoutSchema>;
