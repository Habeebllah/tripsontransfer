"use client";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { useDocuments } from "./hooks/use-documents";
import { DocumentDisplay } from "./document-schema";
import PendingDocumentModal from "./modals/pending-document-modal";
import SubmittedDocumentModal from "./modals/submitted-document-modal";
import RejectedDocumentModal from "./modals/rejected-document-modal";
import DocumentStatusBadge from "./document-status-badge";
import ApprovedDocumentModal from "./modals/approved-document-modal";

export default function DocumentsTab() {
  const { documents, loading, error, updateDocumentStatus } = useDocuments();
  const [isPendingModalOpen, setIsPendingModalOpen] = useState(false);
  const [isSubmittedModalOpen, setIsSubmittedModalOpen] = useState(false);
  const [isApprovedModalOpen, setIsApprovedModalOpen] = useState(false);
  const [isRejectedModalOpen, setIsRejectedModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] =
    useState<DocumentDisplay | null>(null);

  const handleDocumentClick = (doc: DocumentDisplay) => {
    setSelectedDocument(doc);
    if (doc.status === "Pending") {
      setIsPendingModalOpen(true);
    } else if (doc.status === "Submitted") {
      setIsSubmittedModalOpen(true);
    } else if (doc.status === "Verified") {
      setIsApprovedModalOpen(true);
    } else if (doc.status === "Rejected") {
      setIsRejectedModalOpen(true);
    }
  };

  const handleDocumentUpload = (documentId: string, file: File | null) => {
    // In a real application, you would send the file to an API here
    console.log(`Uploading file for document ${documentId}:`, file);
    // Simulate updating the document status to "Submitted" after upload
    updateDocumentStatus(documentId, "Submitted");
  };

  const handleDocumentReupload = (documentId: string, file: File | null) => {
    // In a real application, you would send the new file to an API here
    console.log(`Re-uploading file for document ${documentId}:`, file);
    // Simulate updating the document status to "Submitted" after re-upload
    updateDocumentStatus(documentId, "Submitted");
  };

  if (loading) {
    return (
      <div className="col-center gap-5">
        <h2 className="text-xl font-semibold text-black">Documents</h2>
        <p>Loading documents...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="col-center gap-5">
        <h2 className="text-xl font-semibold text-black">Documents</h2>
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="col-center mx-auto w-full max-w-2xl gap-5">
      <div className="col-center mb-4 w-full gap-1">
        <h2 className="text-xl font-semibold text-black">Documents</h2>
        <p className="text-Grey-500 text-sm font-normal">
          Digital Passport (JPG or PNG)
        </p>
      </div>
      <div className="w-full space-y-3">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className={`border-Grey-50 flex items-center justify-between rounded-lg border bg-white px-4 py-5 ${
              doc.status === "Pending" ? "cursor-pointer hover:bg-gray-50" : ""
            }`}
            onClick={() => handleDocumentClick(doc)}
          >
            <p className="text-sm font-medium text-gray-900">{doc.name}</p>
            <div className="flex cursor-pointer items-center gap-2">
              <DocumentStatusBadge status={doc.status} />
              <ChevronRight className="text-Grey-500 size-4" />
            </div>
          </div>
        ))}
      </div>

      <PendingDocumentModal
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
      />
    </div>
  );
}
