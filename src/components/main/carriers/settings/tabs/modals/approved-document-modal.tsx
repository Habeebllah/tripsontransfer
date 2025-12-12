"use client";
import { DocumentDisplayWithKey } from "../document-schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface ApprovedDocumentModalProps {
  document: DocumentDisplayWithKey | null;
  isOpen: boolean;
  onClose: () => void;
}

const ApprovedDocumentModal = ({
  document,
  isOpen,
  onClose,
}: ApprovedDocumentModalProps) => {
  if (!document) return null;

  // Use actual file URL if available
  const fileUrl = document.fileUrl ?? "/svgs/no-data.svg";

  // Extract file name from URL if available
  const fileName = fileUrl.split("/").pop() ?? "Uploaded Document";

  // Determine if file is image or document
  const isImage = document.type === "image";

  // Optional: file size (if you want to fetch it, you'd need HEAD request, skipping for simplicity)
  const fileSize = ""; // Placeholder, could be added if needed

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0! sm:max-w-[425px]">
        <DialogHeader className="border-Grey-100 border-b px-4 py-6">
          <DialogTitle className="text-start!">{document.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 px-4 py-4">
          <div className="border-Grey-100 flex items-center justify-between rounded-lg border bg-white p-3">
            <div className="flex items-center gap-3">
              {isImage ? (
                <Image
                  src={fileUrl}
                  alt={fileName}
                  width={80}
                  height={80}
                  className="rounded-md object-cover"
                />
              ) : (
                <div className="bg-Secondary-900 flex-center h-12 w-12 rounded-md text-sm font-semibold text-white">
                  {fileName.split(".").pop()?.toUpperCase() ?? "DOC"}
                </div>
              )}
              <div className="col-start gap-1">
                <p className="text-sm font-medium">{fileName}</p>
                {fileSize && (
                  <p className="text-xs text-gray-500">{fileSize}</p>
                )}
                <span className="bg-Green-0 border-Green-25 text-Green-200 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium">
                  Verified
                </span>
              </div>
            </div>
          </div>
          <Button type="button" className="h-10 w-full" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ApprovedDocumentModal;
