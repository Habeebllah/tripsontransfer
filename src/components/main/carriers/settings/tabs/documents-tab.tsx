import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import {
  getDigitalPassportPhotoApi,
  getDriverLicenseBackApi,
  getDriverLicenseFrontApi,
  getSelfieWithDriversLicenseApi,
  getVehicleInsuranceApi,
  getVehicleRegistrationCertificateApi,
  getVehicleSafetyInspectionApi,
} from "@/services/apis/carrier.api";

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
    getDriverLicenseBackApi(),
    getDriverLicenseFrontApi(),
    getSelfieWithDriversLicenseApi(),
    getVehicleInsuranceApi(),
    getVehicleRegistrationCertificateApi(),
    getVehicleSafetyInspectionApi(),
  ]);
  console.log(
    "🚀 ~ DocumentsTab ~ digitalPassportsPhoto:",
    digitalPassportsPhoto,
  );

  return (
    <div className="col-center mx-auto w-full max-w-2xl gap-5">
      <div className="col-center mb-4 w-full gap-1">
        <h2 className="text-xl font-semibold text-black">Documents</h2>
      </div>

      <div className="w-full space-y-3">
        <EmptyUI
          iconSource="/svgs/upload.svg"
          content="No document uploaded yet"
        />
        {/* <div
          className={`border-Grey-50 flex items-center justify-between rounded-lg border bg-white px-4 py-5 ${
            doc.status === "Pending" ? "cursor-pointer hover:bg-gray-50" : ""
          }`}
        >
          <p className="text-sm font-medium text-gray-900">{doc.name}</p>
          <div className="flex cursor-pointer items-center gap-2">
            <DocumentStatusBadge status={doc.status} />
            <ChevronRight className="text-Grey-500 size-4" />
          </div>
        </div> */}
      </div>

      {/* <PendingDocumentModal
        document={selectedDocument}
        isOpen={isPendingModalOpen}
        onClose={() => setIsPendingModalOpen(false)}
        onDocumentUpload={handleDocumentUpload}
      />
      <SubmittedDocumentModal
        document={selectedDocument}
        isOpen={isSubmittedModalOpen}
        onClose={() => setIsSubmittedModalOpen(false)}
      />
      <ApprovedDocumentModal
        document={selectedDocument}
        isOpen={isApprovedModalOpen}
        onClose={() => setIsApprovedModalOpen(false)}
      />
      <RejectedDocumentModal
        document={selectedDocument}
        isOpen={isRejectedModalOpen}
        onClose={() => setIsRejectedModalOpen(false)}
        onDocumentReupload={handleDocumentReupload}
      /> */}
    </div>
  );
}
