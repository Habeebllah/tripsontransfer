import { z } from "zod/v3";

export const CarrierProfileFormSchema = z.object({
  entityType: z.enum(["individual", "legalEntity"], {
    errorMap: () => ({ message: "Entity type is required" }),
  }),
});

export const IndividualCarrierFormSchema = z.object({
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  city: z.string().min(1, "City is required"),
  fullName: z.string().nonempty("Full name is required"),
  phone: z.string().nonempty("Phone is required"),
  email: z.string().nonempty("email is required"),
  taxIdentificationNumber: z.string().optional(),
  language: z.array(z.string()).nonempty("Select at least one language"),
  residentialAddress: z.string().nonempty("Residential address is required"),
});

export const LegalEntityCarrierFormSchema = z.object({
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  city: z.string().min(1, "City is required"),
  fullName: z.string().nonempty("Full name is required"),
  phone: z.string().nonempty("Phone is required"),
  email: z.string().nonempty("email is required"),
  companyName: z.string().nonempty("Company name is required"),
  registrationNumber: z.string().optional(),
  taxIdentificationNumber: z.string().optional(),
  language: z.array(z.string()).nonempty("Select at least one language"),
  residentialAddress: z.string().nonempty("Residential address is required"),
  companyResidentialAddress: z
    .string()
    .nonempty("Company Residential address is required"),
});

export type CarrierProfileFormSchemaType = z.infer<
  typeof CarrierProfileFormSchema
>;
export type IndividualCarrierFormSchemaType = z.infer<
  typeof IndividualCarrierFormSchema
>;
export type LegalEntityCarrierFormSchemaType = z.infer<
  typeof LegalEntityCarrierFormSchema
>;
