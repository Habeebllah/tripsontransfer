import BaseButton from "@/components/ui/buttons/base-button";
import { DialogClose } from "@/components/ui/dialog";
import React from "react";

type StepProps = {
  setStep: React.Dispatch<
    React.SetStateAction<"confirm" | "rate" | "tip" | "success">
  >;
};

export default function ConfirmFinalStopStep({
  setStep,
}: StepProps) {
  return (
    <div className="col-start w-full gap-4">
      <p className="text-sm md:text-base font-normal text-Grey-700">
        The driver says you&apos;re at your final stop. Just tap &apos;Yes,
        confirm&apos; to complete your trip and payment.
      </p>
      <div className="flex-between w-full gap-4">
        <DialogClose className="border-Grey-100 text-Grey-900 w-full rounded-xl border py-3 text-sm font-medium">
          No, Dispute
        </DialogClose>
        <BaseButton
          onClick={() => setStep("rate")}
          className="bg-Secondary-900! min-h-10! py-3! text-white!"
        >
          Yes, Confirm
        </BaseButton>
      </div>
    </div>
  );
}
