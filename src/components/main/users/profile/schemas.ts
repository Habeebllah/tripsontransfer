import { z } from "zod/v3";

export const AboutMeSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email({ message: "Invalid email address" }),
  phoneNumber: z.string().min(1, "Phone number is required"),
  age: z.enum(["< 21", "> 20"], { message: "Age selection is required" }),
});

export type AboutMeSchemaType = z.infer<typeof AboutMeSchema>;

export const PaymentSchema = z.object({
  paypalEmail: z.string().email({ message: "Invalid email address" }).optional().or(z.literal("")),
  cardNumber: z.string().regex(/^\d{4}-\d{4}-\d{4}-\d{4}$/, { message: "Invalid card number format (XXXX-XXXX-XXXX-XXXX)" }).optional().or(z.literal("")),
  expirationDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: "Invalid expiration date format (MM/YY)" }).optional().or(z.literal("")),
  cvv: z.string().regex(/^\d{3,4}$/, { message: "Invalid CVV (3 or 4 digits)" }).optional().or(z.literal("")),
  cardHolderName: z.string().min(1, "Name on card is required").optional().or(z.literal("")),
  address: z.string().min(1, "Address is required").optional().or(z.literal("")),
  city: z.string().min(1, "City is required").optional().or(z.literal("")),
  country: z.string().min(1, "Country is required").optional().or(z.literal("")),
  state: z.string().min(1, "State is required").optional().or(z.literal("")),
  zipCode: z.string().min(1, "ZIP code is required").optional().or(z.literal("")),
}).refine((data) => {
  // If PayPal email is provided, no credit card details are required
  if (data.paypalEmail) {
    return true;
  }

  // If no PayPal email, then credit card details are required
  const creditCardFields = [
    data.cardNumber,
    data.expirationDate,
    data.cvv,
    data.cardHolderName,
    data.address,
    data.city,
    data.country,
    data.state,
    data.zipCode,
  ];

  const allCreditCardFieldsProvided = creditCardFields.every(field => field && field.length > 0);
  const noCreditCardFieldsProvided = creditCardFields.every(field => !field || field.length === 0);

  if (allCreditCardFieldsProvided || noCreditCardFieldsProvided) {
    return true;
  }

  return false; // Mixed state: some credit card fields provided, some not
}, {
  message: "Either provide PayPal email or all credit card details.",
  path: ["paypalEmail"], // Attach error to paypalEmail or a general field
});

export type PaymentSchemaType = z.infer<typeof PaymentSchema>;
