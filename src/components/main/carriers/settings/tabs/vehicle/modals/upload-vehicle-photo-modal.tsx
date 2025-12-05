import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlusIcon } from "lucide-react";

export default function UploadVehiclePhotoModal() {
  return (
    <Dialog>
      <DialogTrigger className="cursor-pointer">
        <span className="bg-Grey-50 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium">
          <PlusIcon /> Add
        </span>
      </DialogTrigger>
    </Dialog>
  );
}
