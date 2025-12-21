"use client";
import BaseButton from "@/components/ui/buttons/base-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuthentication } from "@/context/authenticaion-context";
import { useState, useEffect } from "react";

export default function NewRequestOfferAction() {
  const { user } = useAuthentication();
  const [isOpen, setIsOpen] = useState(false);

  // Automatically open the dialog if the profile is not completed
  useEffect(() => {
    if (user && !user.carrier_profile_completed) {
      setIsOpen(true);
    }
  }, [user]);

  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0!"
      >
        <DialogHeader className="border-Grey-50 border-b p-5">
          <DialogTitle className="text-start!">Notice</DialogTitle>
        </DialogHeader>
        <div className="px-4 pb-4">
          <p className="text-sm font-medium text-black md:text-base">
            You will be able to offer your price after activation. Please fill
            in your profile or contact us.
          </p>
          <BaseButton
            className="mt-4 w-full block bg-Grey-900! text-white hover:bg-Grey-800!"
            href="/carrier/settings"
          >
            Complete Profile
          </BaseButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}
