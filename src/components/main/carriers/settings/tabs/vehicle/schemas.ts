import { z } from "zod/v3";

export const addVehicleFormSchema = z.object({
  brand: z.string().min(1, "Brand is required"),
  model: z.string().min(1, "Model is required"),
  manufactureYear: z.string().min(1, "Manufacture year is required"),
  color: z.string().min(1, "Color is required"),
  licensePlateNumber: z.string().min(1, "License plate number is required"),
  numberOfPassengerSeats: z
    .string()
    .min(1, "Number of passenger seats is required"),
  numberOfLuggagePlaces: z
    .string()
    .min(1, "Number of luggage places is required"),
});

export const requestBrandModelSchema = z.object({
  brand: z.string().min(1, "Brand name is required"),
  model: z.string().min(1, "Model name is required"),
});

export type AddVehicleFormValues = z.infer<typeof addVehicleFormSchema>;
export type RequestBrandModelFormValues = z.infer<
  typeof requestBrandModelSchema
>;

export const additionalInfoFormSchema = z.object({
  carPhotos: z.array(z.string()).min(1, "At least one car photo is required"),
  defaultOptions: z.array(z.string()),
  autocancelBeforeRide: z
    .number()
    .min(0, "Value must be a non-negative number"),
  autocancelAfterRide: z.number().min(0, "Value must be a non-negative number"),
});

export type AdditionalInfoFormValues = z.infer<typeof additionalInfoFormSchema>;
