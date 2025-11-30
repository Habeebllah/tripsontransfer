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

  if (!document) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] p-0!">
        <DialogHeader className="px-4 py-4 border-b border-Grey-100">
          <DialogTitle className="text-start!">{document.name}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-4 py-4 px-6">
          {!previewUrl ? (
            <label htmlFor="file-upload" className="flex flex-col items-center justify-center p-6 cursor-pointer">
              <Image src={Upload} alt="upload icon"  />
              <p className="mt-2 text-base text-center md:text-lg text-Aqua-300 font-medium max-w-[175px] hover:underline"> No photo added, click here to upload</p>
              <Input id="file-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
            </label>
          ) : (
            <div className="flex items-center justify-between p-3 border border-Grey-100 rounded-lg bg-white">
              <div className="flex items-center gap-3">
                <Image src={previewUrl} alt="Preview" width={48} height={48} className="h-12 w-12 object-cover rounded-md" />
                <div>
                  <p className="text-sm font-medium">{selectedFile?.name || "Uploaded Image"}</p>
                  <p className="text-xs text-Grey-500">{selectedFile ? `${(selectedFile.size / 1024).toFixed(0)} KB` : ""}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedFile(null)}>
                <Trash className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          )}
        <Button type="submit" className="w-full h-12" onClick={handleSubmit} disabled={!selectedFile}>
          Submit
        </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PendingDocumentModal;
