import { z } from "zod";

export const documentUploadSchema = z.object({
  digitalPassportPhoto: z.string().nullable(),
  selfieWithDriversLicense: z.string().nullable(),
  vehicleRegistrationCertificate: z.string().nullable(),
  frontDriverLicenseImage: z.string().nullable(),
  backDriverLicenseImage: z.string().nullable(),
  insuranceVehicle: z.string().nullable(),
  transportationLicense: z.string().nullable(),
});

export type DocumentUploadFormValues = z.infer<typeof documentUploadSchema>;

// For the UI rendering, we'll also need a status enum and a display schema
export const DocumentStatusSchema = z.enum([
  "Pending",
  "Under Review",
  "Verified",
  "Rejected",
]);

export const DocumentDisplaySchema = z.object({
  id: z.string(),
  name: z.string(),
  status: DocumentStatusSchema,
  type: z.enum(["image", "file"]).optional(),
});

export type DocumentDisplay = z.infer<typeof DocumentDisplaySchema>;

export interface DocumentDisplayWithKey extends DocumentDisplay {
  serverKey: DocumentServerKey;
  fileUrl?: string | null;
}
