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

interface SubmittedDocumentModalProps {
  document: DocumentDisplayWithKey | null;
  isOpen: boolean;
  onClose: () => void;
}

const SubmittedDocumentModal = ({
  document,
  isOpen,
  onClose,
}: SubmittedDocumentModalProps) => {
  if (!document) return null;
  const fileUrl = document.fileUrl ?? "/svgs/no-data.svg";
  const fileName = fileUrl.split("/").pop() ?? "Uploaded Document";
  const isImage = document.type === "image";
  const fileSize = "";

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
                <span className="bg-Yellow-0 text-Yellow-100 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium">
                  Submitted - Pending Verification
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

export default SubmittedDocumentModal;
