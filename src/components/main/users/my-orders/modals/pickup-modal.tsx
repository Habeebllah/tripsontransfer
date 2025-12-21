"use client";

import BaseButton from "@/components/ui/buttons/base-button";
import SubmitButton from "@/components/ui/buttons/submit-button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { handleError, handleSuccess } from "@/helpers/status";
import { passengerConfirmStartTripRequestAction } from "@/lib/actions/ride-status.action";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PickUpModal({ data }: { data: TripPageOffer }) {
  const { refresh, push } = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleStartTrip = async () => {
    setIsSubmitting(true);
    try {
      const rsp = await passengerConfirmStartTripRequestAction(
        String(data.id),
        {
          request_type: data.request_type,
        },
      );

      if (rsp?.error) {
        handleError(rsp?.message);
      } else {
        handleSuccess(rsp.message, push, "/user/my-orders");
        setIsOpen(false);
        refresh();
      }
    } catch (error) {
      console.error("Error during email sign up:", error);
      handleError("Something went wrong during email sign up.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <div className="border-Grey-100 flex w-full flex-col items-start justify-start gap-4 rounded-xl border bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="col-start max-w-[614px] gap-2">
          <h2 className="text-Grey-900 text-xl font-medium md:text-2xl">
            Pickup Alert
          </h2>
          <p className="text-Grey-400 text-sm font-normal md:text-base">
            Driver is at the pickup location. Please confirm to start the trip.
          </p>
        </div>
        <DialogTrigger asChild>
          <BaseButton
            onClick={() => setIsOpen(true)}
            className="px-6 py-3! md:w-fit!"
          >
            Confirm, Pickup
          </BaseButton>
        </DialogTrigger>
      </div>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            Confirm Pickup
          </DialogTitle>
        </DialogHeader>
        <div className="w-full space-y-4 px-4 pb-4 text-sm">
          <p className="text-Grey-700 text-center text-base font-medium md:text-lg">
            Confirm that you have seen the driver and the vehicle to start your
            trip.
          </p>
          <div className="flex-between w-full gap-4">
            <DialogClose className="border-Grey-100 text-Grey-900 w-full rounded-xl border py-3 text-sm font-medium">
              No
            </DialogClose>
            <SubmitButton
              onClick={handleStartTrip}
              isSubmitting={isSubmitting}
              disabled={isSubmitting}
              className="bg-Secondary-900! min-h-10! py-3! text-white!"
            >
              Yes, Confirm
            </SubmitButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
