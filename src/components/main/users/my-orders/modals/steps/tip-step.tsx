import GetUserName from "@/components/main/header/get-user-name";
import BaseButton from "@/components/ui/buttons/base-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import RadioButton from "@/components/ui/form/radio-button";
import { cn } from "@/lib/utils";
import { DialogClose } from "@radix-ui/react-dialog";
import Image from "next/image";
import React, { useState } from "react";

type StepProps = {
  setStep: React.Dispatch<
    React.SetStateAction<"confirm" | "rate" | "tip" | "success">
  >;
};

export default function TipStep({ setStep }: StepProps) {
  const [tipAmount, setTipAmount] = useState<number | null>(null);
  const [selectPayment, setSelectPayment] = useState("stripe");

  const handleTip = () => {
    if (!tipAmount) return;
    setStep("success");
  };

  return (
    <div className="col-center w-full gap-6 text-sm">
      <div className="col-center gap-4">
        <GetUserName
          fullName="John Doe"
          className="bg-Aqua-25! size-20 text-2xl"
        />
        <h2 className="text-Grey-800 text-center text-xl font-bold md:text-2xl">
          A 5 star <br /> ! Wanna add tip for Gregory?
        </h2>
      </div>
      <div className="col-center w-full gap-5 pb-6">
        <div className="grid w-full grid-cols-4 items-start justify-start gap-4">
          {[5, 10, 25, 50].map((tip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setTipAmount(tip)}
              className={cn(
                "flex-center border-Grey-100 text-Grey-900 w-full rounded border py-2 text-sm font-bold",
                tip === tipAmount && "border-Primary-300",
              )}
            >
              ${tip}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setTipAmount(null)}
          className="text-Aqua-300 text-sm font-medium underline md:text-base"
        >
          Choose other amount
        </button>
        <Dialog>
          <DialogTrigger asChild>
            <BaseButton
              disabled={!tipAmount}
              className="!bg-Secondary-900! min-h-10! max-w-[366px]! py-3! text-white!"
            >
              Proceed
            </BaseButton>
          </DialogTrigger>
          <DialogContent
            aria-describedby={undefined}
            className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
          >
            <DialogHeader className="border-Grey-50 w-full border-b p-2">
              <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
                Pay With
              </DialogTitle>
            </DialogHeader>
            <div className="w-full px-4 pb-8 md:pb-12">
              <div className="col-start mb-5 w-full gap-2">
                <div className="flex-between w-full">
                  <h4 className="text-sm font-normal text-[#4D4D4D]">
                    Amount to tip
                  </h4>
                  <h6 className="text-sm font-normal text-[#4D4D4D]">
                    Order №070490
                  </h6>
                </div>
                <h3 className="text-Grey-900 text-2xl font-medium md:text-3xl">
                  ${tipAmount}
                </h3>
              </div>
              <div className="col-start w-full gap-4">
                <label
                  htmlFor="paymentMethod"
                  className="text-Grey-500 text-sm font-medium md:text-base"
                >
                  Payment methods
                </label>
                {["paypal", "stripe"].map((payment, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectPayment(payment)}
                    className={cn(
                      "border-Grey-100 text-Grey-900 flex-between min-h-12 w-full rounded-xl border px-4 text-sm font-normal md:text-base",
                      payment === selectPayment && "border-Aqua-50",
                    )}
                  >
                    <div className="flex-start gap-2">
                      <RadioButton
                        selected={payment === selectPayment}
                        className="size-6"
                        selectedClassName="bg-Aqua-200"
                      />
                      <span className="capitalize">{payment}</span>
                    </div>
                    <Image
                      src={`/svgs/${payment}.svg`}
                      alt="payment icons"
                      width={30}
                      height={30}
                    />
                  </button>
                ))}
              </div>
              <BaseButton
                disabled={!tipAmount}
                onClick={handleTip}
                className="bg-Aqua-300! mt-5 min-h-10!"
              >
                Proceed
              </BaseButton>
            </div>
          </DialogContent>
        </Dialog>
        <DialogClose className="text-Grey-900 text-sm font-semibold md:text-base">
          Maybe Next Time
        </DialogClose>
      </div>
    </div>
  );
}
