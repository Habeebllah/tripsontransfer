import {
  getDigitalPassportPhotoApi,
  getDriverLicenseBackApi,
  getDriverLicenseFrontApi,
  getSelfieWithDriversLicenseApi,
  getVehicleInsuranceApi,
  getVehicleRegistrationCertificateApi,
  getVehicleSafetyInspectionApi,
} from "@/services/apis/carrier.api";
import DocumentCard from "./documents-upload/document-card";
import { mapStatus, mockDocuments } from "./hooks/use-documents";

export default async function DocumentsTab() {
  const [
    digitalPassportsPhoto,
    driverLicenseFront,
    driverLicenseBack,
    selfiesWithDriversLicense,
    vehicleInsurance,
    vehicleRegistrationCertificate,
    vehicleSafetyInspection,
  ] = await Promise.all([
    getDigitalPassportPhotoApi(),
    getDriverLicenseFrontApi(),
    getDriverLicenseBackApi(),
    getSelfieWithDriversLicenseApi(),
    getVehicleInsuranceApi(),
    getVehicleRegistrationCertificateApi(),
    getVehicleSafetyInspectionApi(),
  ]);

  const mergedDocuments = [
    {
      ...mockDocuments[0],
      status: mapStatus(
        "status" in digitalPassportsPhoto.body ? digitalPassportsPhoto.body : null
      ),
      fileUrl: "photo_url" in digitalPassportsPhoto.body ? digitalPassportsPhoto.body.photo_url : null,
    },
    {
      ...mockDocuments[1],
      status: mapStatus(
        "status" in selfiesWithDriversLicense.body ? selfiesWithDriversLicense.body : null
      ),
      fileUrl: "photo_url" in selfiesWithDriversLicense.body ? selfiesWithDriversLicense.body.photo_url : null,
    },
    {
      ...mockDocuments[2],
      status: mapStatus(
        "status" in vehicleRegistrationCertificate.body ? vehicleRegistrationCertificate.body : null
      ),
      fileUrl: "document_url" in vehicleRegistrationCertificate.body ? vehicleRegistrationCertificate.body.document_url : null,
    },
    {
      ...mockDocuments[3],
      status: mapStatus(
        "status" in driverLicenseFront.body ? driverLicenseFront.body : null
      ),
      fileUrl: "photo_url" in driverLicenseFront.body ? driverLicenseFront.body.photo_url : null,
    },
    {
      ...mockDocuments[4],
      status: mapStatus(
        "status" in driverLicenseBack.body ? driverLicenseBack.body : null
      ),
      fileUrl: "photo_url" in driverLicenseBack.body ? driverLicenseBack.body.photo_url : null,
    },
    {
      ...mockDocuments[5],
      status: mapStatus(
        "status" in vehicleInsurance.body ? vehicleInsurance.body : null
      ),
      fileUrl: "document_url" in vehicleInsurance.body ? vehicleInsurance.body.document_url : null,
    },
    {
      ...mockDocuments[6],
      status: mapStatus(
        "status" in vehicleSafetyInspection.body ? vehicleSafetyInspection.body : null
      ),
      fileUrl: "document_url" in vehicleSafetyInspection.body ? vehicleSafetyInspection.body.document_url : null,
    },
  ];

  return (
    <div className="col-center mx-auto w-full max-w-2xl gap-5">
      <div className="col-center mb-4 w-full gap-1">
        <h2 className="text-xl font-semibold text-black">Documents</h2>
      </div>

      <div className="w-full space-y-3">
        <DocumentCard documents={mergedDocuments} />
      </div>
    </div>
  );
}
