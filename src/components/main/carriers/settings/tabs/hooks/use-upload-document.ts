import {
  createDigitalPassportPhotoAction,
  createDriverLicenseBackAction,
  createDriverLicenseFrontAction,
  createSelfieWithDriversLicenseAction,
  createVehicleInsuranceAction,
  createVehicleRegistrationCertificateAction,
  createVehicleSafetyInspectionAction,
} from "@/lib/actions/carrier.action";
import { useState } from "react";
import { DocumentDisplayWithKey } from "../document-schema";

const uploadActionMap: Record<
  DocumentServerKey,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (body: FormData) => Promise<any>
> = {
  digitalPassport: createDigitalPassportPhotoAction,
  selfieWithDl: createSelfieWithDriversLicenseAction,
  vehicleReg: createVehicleRegistrationCertificateAction,
  dlFront: createDriverLicenseFrontAction,
  dlBack: createDriverLicenseBackAction,
  insurance: createVehicleInsuranceAction,
  vehicleInspection: createVehicleSafetyInspectionAction,
};

export function useUploadDocument() {
  const [loading, setLoading] = useState(false);

  async function uploadDocument(document: DocumentDisplayWithKey, file: File) {
    setLoading(true);

    try {
      const formData = new FormData();
      const formDataFieldMap: Record<DocumentServerKey, "photo" | "document"> =
        {
          digitalPassport: "photo",
          selfieWithDl: "photo",
          dlFront: "photo",
          dlBack: "photo",
          vehicleReg: "document",
          insurance: "document",
          vehicleInspection: "document",
        };

      formData.append(formDataFieldMap[document.serverKey], file);

      const action = uploadActionMap[document.serverKey];

      const result = await action(formData);

      return result;
    } catch (err) {
      console.log("🚀 ~ uploadDocument ~ err:", err);
      return {
        error: true,
        message: "Upload failed",
      };
    } finally {
      setLoading(false);
    }
  }

  return {
    uploadDocument,
    loading,
  };
}
