"use client"
import { DocumentDisplay } from "../document-schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface ApprovedDocumentModalProps {
  document: DocumentDisplay | null;
  isOpen: boolean;
  onClose: () => void;
}

const ApprovedDocumentModal = ({
  document,
  isOpen,
  onClose,
}: ApprovedDocumentModalProps) => {
  if (!document) return null;

  // In a real application, you would fetch the actual uploaded image URL
  const dummyImageUrl = "/images/driver.png"; // Using a placeholder image

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] p-0!">
        <DialogHeader className="border-b border-Grey-100 px-4 py-6">
          <DialogTitle className="text-start!">{document.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4 px-4">
          <div className="flex items-center justify-between p-3 border border-Grey-100 rounded-lg bg-white">
            <div className="flex items-center gap-3">
              <Image src={dummyImageUrl} alt="Submitted Document" width={48} height={48} className="size-12! md:size-24! object-cover rounded-md" />
              <div className="col-start gap-1">
                <p className="text-sm font-medium">IMG_294u8568</p> 
                <p className="text-xs text-gray-500">200 KB</p> 
                <span className="inline-flex items-center rounded-full bg-Green-0 px-2 py-0.5 text-xs font-medium border-Green-25 text-Green-200">
                  Verified
                </span>
              </div>
            </div>
          </div>
        <Button type="button" className="w-full h-10" onClick={onClose}>
          Close
        </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ApprovedDocumentModal;
