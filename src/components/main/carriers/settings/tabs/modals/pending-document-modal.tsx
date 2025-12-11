import { useState, useEffect } from "react";
import { Trash } from "lucide-react";
import Upload from "/public/svgs/upload.svg";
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

const PendingDocumentModal = ({
  document,
  isOpen,
  onClose,
  onDocumentUpload,
}: {
  document: DocumentDisplay | null;
  isOpen: boolean;
  onClose: () => void;
  onDocumentUpload: (documentId: string, file: File | null) => void;
}) => {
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

  const handleSubmit = () => {
    if (document) {
      onDocumentUpload(document.id, selectedFile);
      onClose();
    }
  };

  console.log("🚀 ~ PendingDocumentModal ~ document:", document);
  if (!document) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-0! sm:max-w-[425px]">
        <DialogHeader className="border-Grey-100 border-b px-4 py-4">
          <DialogTitle className="text-start!">{document.name}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-4 px-6 py-4">
          {!previewUrl ? (
            <label
              htmlFor="file-upload"
              className="flex cursor-pointer flex-col items-center justify-center p-6"
            >
              <Image src={Upload} alt="upload icon" />
              <p className="text-Aqua-300 mt-2 max-w-[175px] text-center text-base font-medium hover:underline md:text-lg">
                {" "}
                No {document.type === "image" ? "image" : "document"} added,
                click here to upload
              </p>
              <p className="text-Grey-300 mt-4 text-xs font-normal">
                {document.type === "image"
                  ? "(100X100) JPG, PNG."
                  : "PDF, CSV, DOC, DOCX, XLS, XLSX"}{" "}
                1MB Max.
              </p>
              <Input
                id="file-upload"
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept={
                  document.type === "image"
                    ? "image/jpeg, image/png"
                    : "application/pdf, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                }
              />
            </label>
          ) : (
            <div className="border-Grey-100 flex items-center justify-between rounded-lg border bg-white p-3">
              {document.type === "image" ? (
                <div className="flex items-center gap-3">
                  <Image
                    src={previewUrl}
                    alt="Preview"
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-md object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium">
                      {selectedFile?.name || "Uploaded Image"}
                    </p>
                    <p className="text-Grey-500 text-xs">
                      {selectedFile
                        ? `${(selectedFile.size / 1024).toFixed(0)} KB`
                        : ""}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="bg-Secondary-900 flex-center h-12 w-12 rounded-md object-cover text-sm font-semibold text-white">
                    {selectedFile?.name.split(".")[1].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      {selectedFile?.name || "Uploaded document"}
                    </p>
                    <p className="text-Grey-500 text-xs">
                      {selectedFile
                        ? `${(selectedFile.size / 1024).toFixed(0)} KB`
                        : ""}
                    </p>
                  </div>
                </div>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedFile(null)}
              >
                <Trash className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          )}
          <Button
            type="submit"
            className="h-12 w-full"
            onClick={handleSubmit}
            disabled={!selectedFile}
          >
            Submit
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PendingDocumentModal;
