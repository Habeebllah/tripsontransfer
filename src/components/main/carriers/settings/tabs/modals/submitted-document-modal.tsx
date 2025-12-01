"use client";
import { DocumentDisplay } from "../document-schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface SubmittedDocumentModalProps {
  document: DocumentDisplay | null;
  isOpen: boolean;
  onClose: () => void;
}

const SubmittedDocumentModal = ({
  document,
  isOpen,
  onClose,
}: SubmittedDocumentModalProps) => {
  if (!document) return null;

  // For submitted documents, we'll assume a dummy image for now
  // In a real application, you would fetch the actual uploaded image URL
  const dummyImageUrl = "/images/driver.png"; // Using a placeholder image

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0! sm:max-w-[425px]">
        <DialogHeader className="border-Grey-100 border-b px-4 py-6">
          <DialogTitle className="text-start!">{document.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 px-4 py-4">
          <div className="border-Grey-100 flex items-center justify-between rounded-lg border bg-white p-3">
            <div className="flex items-center gap-3">
              <Image
                src={dummyImageUrl}
                alt="Submitted Document"
                width={48}
                height={48}
                className="size-12! rounded-md object-cover md:size-24!"
              />
              <div className="col-start gap-1">
                <p className="text-sm font-medium">IMG_294u8568</p>
                <p className="text-xs text-gray-500">200 KB</p>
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
