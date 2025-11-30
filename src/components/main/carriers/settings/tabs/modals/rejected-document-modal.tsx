"use client"
import { useState, useEffect } from "react";
import { Trash } from "lucide-react";
import Upload from '/public/svgs/upload.svg'
import { DocumentDisplay } from "../document-schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

interface RejectedDocumentModalProps {
  document: DocumentDisplay | null;
  isOpen: boolean;
  onClose: () => void;
  onDocumentReupload: (documentId: string, file: File | null) => void;
}

const RejectedDocumentModal = ({
  document,
  isOpen,
  onClose,
  onDocumentReupload,
}: RejectedDocumentModalProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreviewUrl(null);
  }, [selectedFile]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    } else {
      setSelectedFile(null);
    }
  };

  const handleDeleteAndReupload = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  const handleSubmit = () => {
    if (document) {
      onDocumentReupload(document.id, selectedFile);
      onClose();
    }
  };

  if (!document) return null;

  // Placeholder for rejection reason and current rejected image
  const rejectionReason = "Vitae cursus nisl vulputate commodo semper consequat ut ipsum nibh. Dui quis lectus at magna.";
  const rejectedImageUrl = "/images/driver.png"; // Using a placeholder image for the rejected one

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] max-h-[98vh] overflow-x-hidden overflow-y-auto p-0!">
        <DialogHeader className="border-Grey-50 border-b p-5">
          <DialogTitle className="text-start!">{document.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4 px-4">
          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-white shadow-sm">
            <div className="flex items-center gap-3">
              <Image src={rejectedImageUrl} alt="Rejected Document" width={48} height={48} className="size-12! md:size-24! object-cover rounded-md" />
             <div className="col-start gap-2">
                <p className="text-sm font-medium text-gray-800">IMG_294u8568</p> {/* Placeholder name */}
                <p className="text-xs text-gray-500">200 KB</p> {/* Placeholder size */}
                <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">
                  Rejected
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-Grey-500 font-medium mt-2">
            <span className="text-Grey-900">Reason for rejection</span> - {rejectionReason} 
            <span
                className="text-sm text-Red-100 cursor-pointer hover:underline block"
                onClick={handleDeleteAndReupload}
            >
                 Delete image and upload correct
            </span>
          </p>

          {!previewUrl ? (
            <label htmlFor="file-upload" className="flex flex-col items-center justify-center p-6 cursor-pointer">
                <Image src={Upload} alt="upload icon"  />
                <p className="mt-2 text-base text-center md:text-lg text-Aqua-300 font-medium max-w-[175px] hover:underline"> No photo added, click here to upload</p>
                <Input id="file-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
            </label>
          ) : (
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-white shadow-sm">
              <div className="flex items-center gap-3">
                <Image src={previewUrl} alt="Preview" width={48} height={48} className="h-12 w-12 object-cover rounded-md" />
                <div>
                  <p className="text-sm font-medium text-gray-800">{selectedFile?.name || "Uploaded Image"}</p>
                  <p className="text-xs text-gray-500">{selectedFile ? `${(selectedFile.size / 1024).toFixed(0)} KB` : ""}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedFile(null)}>
                <Trash className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          )}
        <Button type="submit" className="w-full" onClick={handleSubmit} disabled={!selectedFile}>
          Submit
        </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RejectedDocumentModal;
