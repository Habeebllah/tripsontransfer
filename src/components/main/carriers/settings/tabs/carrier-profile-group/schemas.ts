import { z } from "zod/v3";

export const CarrierProfileFormSchema = z.object({
  country: z.string().nonempty("Country is required"),
  entityType: z.enum(["individual", "legalEntity"], {
    errorMap: () => ({ message: "Entity type is required" }),
  }),
});

export const IndividualCarrierFormSchema = z.object({
  fullName: z.string().nonempty("Full name is required"),
  taxIdentificationNumber: z
    .string()
    .nonempty("Tax identification number is required"),
  language: z.string().nonempty("Language is required"),
  registrationAddress: z.string().nonempty("Registration address is required"),
});

export const LegalEntityCarrierFormSchema = z.object({
  fullName: z.string().nonempty("Full name is required"),
  registrationNumber: z.string().nonempty("Registration number is required"),
  taxIdentificationNumber: z
    .string()
    .nonempty("Tax identification number is required"),
  language: z.string().nonempty("Language is required"),
  registrationAddress: z.string().nonempty("Registration address is required"),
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
