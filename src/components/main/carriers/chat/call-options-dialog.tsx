"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { X, ChevronRight } from "lucide-react";

interface CallOptionsDialogProps {
  children: React.ReactNode;
  onAppCall: () => void;
  onPhoneCall: () => void;
}

export default function CallOptionsDialog({
  children,
  onAppCall,
}: CallOptionsDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent aria-describedby={undefined} className="p-0 sm:max-w-[425px]">
        <DialogHeader className="border-b p-4">
          <DialogTitle className="text-lg font-semibold">Call Via</DialogTitle>
          <button
            onClick={() => setOpen(false)}
            className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:pointer-events-none"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
        </DialogHeader>
        <div className="p-4">
          <div
            className="hover:bg-Grey-50 border-Grey-100 mb-2 flex cursor-pointer items-center justify-between rounded-lg border p-3"
            onClick={() => {
              onAppCall();
              setOpen(false);
            }}
          >
            <div>
              <p className="font-medium">App Call</p>
              <p className="text-Grey-500 text-sm">
                Call directly through GetTranzport app at no cost.
              </p>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </div>
          {/*   <div
            className="hover:bg-Grey-50 border-Grey-100 flex cursor-pointer items-center justify-between rounded-lg border p-3"
            onClick={() => {
              onPhoneCall();
              setOpen(false);
            }}
          >
            <div>
              <p className="font-medium">Phone call</p>
              <p className="text-Grey-500 text-sm">
                Call directly through your phone carrier at a cost.
              </p>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </div>
          */}
        </div>
      </DialogContent>
    </Dialog>
  );
}
