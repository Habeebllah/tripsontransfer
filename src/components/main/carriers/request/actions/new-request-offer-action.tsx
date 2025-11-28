"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter, useSearchParams } from "next/navigation";

export default function NewRequestOfferAction() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query");
  const { back } = useRouter();

  return (
    <Dialog
      open={query === "profile-setup"}
      onOpenChange={() => {
        back();
      }}
    >
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0!"
      >
        <DialogHeader className="border-Grey-50 border-b p-5">
          <DialogTitle className="text-start!">Notice</DialogTitle>
        </DialogHeader>
        <div className="px-4 pb-4">
          <p className="text-sm font-medium text-black md:text-base">
            You will be able to offer your price after activation, Please fill
            in your profile or contact us
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
