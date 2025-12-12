"use client";

import { ChevronRight } from "lucide-react";
import DocumentStatusBadge from "../document-status-badge";
import PendingDocumentModal from "../modals/pending-document-modal";
import { DocumentDisplayWithKey } from "../document-schema";
import { useState } from "react";
import { useUploadDocument } from "../hooks/use-upload-document";
import { showErrorToast, showSuccessToast } from "@/lib/toast";
import { useRouter } from "next/navigation";
import SubmittedDocumentModal from "../modals/submitted-document-modal";
import ApprovedDocumentModal from "../modals/approved-document-modal";
import RejectedDocumentModal from "../modals/rejected-document-modal";
import { cn } from "@/lib/utils";

export default function DocumentCard({
  documents,
}: {
  documents: DocumentDisplayWithKey[];
}) {
  const { uploadDocument, loading } = useUploadDocument();
  const { refresh } = useRouter();
  const [isPendingModalOpen, setIsPendingModalOpen] = useState(false);
  const [isSubmittedModalOpen, setIsSubmittedModalOpen] = useState(false);
  const [isApprovedModalOpen, setIsApprovedModalOpen] = useState(false);
  const [isRejectedModalOpen, setIsRejectedModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] =
    useState<DocumentDisplayWithKey | null>(null);

  const handleDocumentClick = (doc: DocumentDisplayWithKey) => {
    setSelectedDocument(doc);
    if (doc.status === "Pending") {
      setIsPendingModalOpen(true);
    } else if (doc.status === "Under Review") {
      setIsSubmittedModalOpen(true);
    } else if (doc.status === "Verified") {
      setIsApprovedModalOpen(true);
    } else if (doc.status === "Rejected") {
      setIsRejectedModalOpen(true);
    }
  };

  async function handleDocumentUpload(documentId: string, file: File | null) {
    if (!file) return;

    const doc = documents.find((d) => d.id === documentId);
    if (!doc) return;

    const result = await uploadDocument(doc, file);

    if (!result.error) {
      showSuccessToast(result.message);
      refresh();
      setIsPendingModalOpen(false);
      setIsRejectedModalOpen(false);
    } else {
      showErrorToast(result.message);
    }
  }

  return (
    <div className="w-full">
      <div className="w-full space-y-3">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className={cn(
              "border-Grey-50 flex items-center justify-between rounded-lg border bg-white px-4 py-5",
              doc.status === "Pending" ? "hover:bg-Grey-50 cursor-pointer" : "",
            )}
            onClick={() => handleDocumentClick(doc)}
          >
            <p className="text-sm font-medium text-Grey-900">{doc.name}</p>

            <div className="flex cursor-pointer items-center gap-2">
              <DocumentStatusBadge status={doc.status} />
              <ChevronRight className="size-4 text-gray-500" />
            </div>
          </div>
        ))}
      </div>

      <PendingDocumentModal
        document={selectedDocument}
        isOpen={isPendingModalOpen}
        onClose={() => setIsPendingModalOpen(false)}
        onDocumentUpload={handleDocumentUpload}
        isSubmitting={loading}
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
        onDocumentReupload={handleDocumentUpload}
        isSubmitting={loading}
      />
    </div>
  );
}
