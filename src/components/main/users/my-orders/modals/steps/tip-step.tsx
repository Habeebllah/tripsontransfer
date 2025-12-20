import GetUserName from "@/components/main/header/get-user-name";
import BaseButton from "@/components/ui/buttons/base-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useApplication } from "@/context/application-context";
import {
  isDeliveryTripOffer,
  isHourlyTripOffer,
  isTripOffer,
} from "@/helpers/ride";
import { getFirstName } from "@/helpers/string";
import { getCurrencySymbol } from "@/lib/currency";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { DialogClose } from "@radix-ui/react-dialog";
import { Loader2 } from "lucide-react";
import React, { useState } from "react";

type StepProps = {
  setStep: React.Dispatch<
    React.SetStateAction<"confirm" | "rate" | "tip" | "success">
  >;
  data: TripPageOffer;
};

export default function TipStep({ data }: StepProps) {
  const { offers, id, request_type } = data;
  const offer = offers[0];
  const driverInfo = isTripOffer(offer)
    ? {
        fullname: offer.driver_fullname,
        email: offer.driver_email,
        phone: offer.driver_phone,
        languages: offer.driver_languages,
      }
    : isDeliveryTripOffer(offer) || isHourlyTripOffer(offer)
      ? offer.driver_info
      : null;

  const [tipAmount, setTipAmount] = useState<number | null>(null);
  const { currency } = useApplication();
  const [loading, setLoading] = useState(false);

  const handleTip = async () => {
    if (!tipAmount) return;
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/tip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(tipAmount),
          currency: currency.name.toLocaleLowerCase(),
          description: `Tip Payment for trip with ${
            driverInfo ? getFirstName(driverInfo.fullname) : "Driver"
          }`,
          offer_id: id,
          request_type: request_type,
        }),
      });

      const data = await res.json();
      if (data?.url) {
        window.location.href = data.url;
      } else {
        console.error(data);
        showToast(`Tip amount is too small`, "error");
      }
    } catch (err) {
      showToast(`Error: ${err}`, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col-center w-full gap-6 text-sm">
      <div className="col-center gap-4">
        <GetUserName
          fullName={driverInfo ? driverInfo.fullname : "Driver"}
          className="bg-Aqua-25! size-20 text-2xl"
        />
        <h2 className="text-Grey-800 text-center text-xl font-bold md:text-2xl">
          A 5 star <br /> ! Wanna add tip for{" "}
          {driverInfo ? getFirstName(driverInfo.fullname) : "Driver"}?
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
              {getCurrencySymbol(currency.code as CurrencyCode)}
              {tip}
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
                </div>
                <h3 className="text-Grey-900 text-2xl font-medium md:text-3xl">
                  {getCurrencySymbol(currency.code as CurrencyCode)}
                  {tipAmount}
                </h3>
              </div>
              {/* <div className="col-start w-full gap-4">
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
              </div> */}
              <BaseButton
                disabled={!tipAmount || loading}
                onClick={handleTip}
                className="bg-Aqua-300! mt-5 min-h-10!"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin" />
                    <span className="text-sm">Submitting...</span>
                  </div>
                ) : (
                  "Proceed"
                )}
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
