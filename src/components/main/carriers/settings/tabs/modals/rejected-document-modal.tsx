"use client";
import { useState, useEffect } from "react";
import { Trash } from "lucide-react";
import Upload from "/public/svgs/upload.svg";
import { DocumentDisplayWithKey } from "../document-schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import SubmitButton from "@/components/ui/buttons/submit-button";

interface RejectedDocumentModalProps {
  document: DocumentDisplayWithKey | null;
  isOpen: boolean;
  onClose: () => void;
  onDocumentReupload: (documentId: string, file: File | null) => void;
  isSubmitting: boolean;
}

const RejectedDocumentModal = ({
  document,
  isOpen,
  onClose,
  onDocumentReupload,
  isSubmitting,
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

  const rejectionReason = "Document provided is invalid";
  const fileUrl = document.fileUrl ?? "/svgs/no-data.svg";
  const fileName = fileUrl.split("/").pop() ?? "Uploaded Document";
  const isImage = document.type === "image";
  const fileSize = "";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0! sm:max-w-[425px]">
        <DialogHeader className="border-Grey-50 border-b p-5">
          <DialogTitle className="text-start!">{document.name}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 px-4 py-4">
          <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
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
              <div className="col-start gap-2">
                <p className="text-sm font-medium">{fileName}</p>
                {fileSize && (
                  <p className="text-xs text-gray-500">{fileSize}</p>
                )}
                <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">
                  Rejected
                </span>
              </div>
            </div>
          </div>

          <p className="text-Grey-500 mt-2 text-xs font-medium">
            <span className="text-Grey-900">Reason for rejection</span> -{" "}
            {rejectionReason}
            <span
              className="text-Red-100 block cursor-pointer text-sm hover:underline"
              onClick={handleDeleteAndReupload}
            >
              Delete image and upload correct
            </span>
          </p>

          {!previewUrl ? (
            <label
              htmlFor="file-upload"
              className="flex cursor-pointer flex-col items-center justify-center p-6"
            >
              <Image src={Upload} alt="upload icon" />
              <p className="text-Aqua-300 mt-2 max-w-[175px] text-center text-base font-medium hover:underline md:text-lg">
                {" "}
                No photo added, click here to upload
              </p>
              <Input
                id="file-upload"
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept="image/*"
              />
            </label>
          ) : (
            <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
              <div className="flex items-center gap-3">
                <Image
                  src={previewUrl}
                  alt="Preview"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-md object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {selectedFile?.name || "Uploaded Image"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {selectedFile
                      ? `${(selectedFile.size / 1024).toFixed(0)} KB`
                      : ""}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                type="button"
                onClick={() => setSelectedFile(null)}
              >
                <Trash className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          )}
          <SubmitButton
            className="bg-Grey-900! hover:bg-Grey-90! h-12 w-full"
            disabled={!selectedFile}
            isSubmitting={isSubmitting}
          >
            Submit
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RejectedDocumentModal;
