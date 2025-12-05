import { z } from "zod/v3";

export const addVehicleFormSchema = z.object({
  brand: z.string().min(1, "Brand is required"),
  model: z.string().min(1, "Model is required"),
  year: z.string().min(1, "Manufacture year is required"),
  color: z.string().min(1, "Color is required"),
  status: z.string().min(1, "Status is required"),
  plate_number: z.string().min(1, "License plate number is required"),
  no_of_passengers: z
    .number()
    .positive()
    .min(1, "Number of passenger seats is required"),
  no_of_luggage: z
    .number()
    .positive()
    .min(1, "Number of luggage places is required"),
  wifi: z.boolean().optional(),
  ac: z.boolean().optional(),
  charger: z.boolean().optional(),
  armored: z.boolean().optional(),
  water: z.boolean().optional(),
  disabled: z.boolean().optional(),
});

export const requestBrandModelSchema = z.object({
  brand: z.string().min(1, "Brand name is required"),
  model: z.string().min(1, "Model name is required"),
});

export type AddVehicleFormValues = z.infer<typeof addVehicleFormSchema>;
export type RequestBrandModelFormValues = z.infer<
  typeof requestBrandModelSchema
>;

export const carrierVehiclePictureSchema = z.object({
  picture: z.any().optional(),
  is_primary: z.boolean(),
});

export const additionalInfoFormSchema = z.object({
  wifi: z.boolean().optional(),
  ac: z.boolean().optional(),
  charger: z.boolean().optional(),
  armored: z.boolean().optional(),
  water: z.boolean().optional(),
  disabled: z.boolean().optional(),
  autocancelBeforeRide: z
    .number()
    .min(0, "Value must be a non-negative number"),
  autocancelAfterRide: z.number().min(0, "Value must be a non-negative number"),
});

export type AdditionalInfoFormValues = z.infer<typeof additionalInfoFormSchema>;
export type CarrierVehiclePictureSchemaType = z.infer<
  typeof carrierVehiclePictureSchema
>;
