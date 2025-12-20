"use client";

import { Button } from "@/components/ui/button";
import { tipRequestAction } from "@/lib/actions/ride-status.action";
import { DialogClose } from "@radix-ui/react-dialog";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function SubmitTipVerification({
  currency,
  amount,
  driver,
  offerId,
  requestType,
  sessionId,
}: {
  driver: string;
  sessionId: string;
  offerId: string;
  requestType: OriginalRequestType;
  amount: number;
  currency: CurrencyCode;
}) {
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function verifyTip() {
      try {
        const res = await fetch(`/api/stripe/session?session_id=${sessionId}`);
        const data = await res.json();

        if (!data.paymentIntentId) {
          throw new Error("Payment not completed");
        }

        const response = await tipRequestAction(offerId, {
          request_type: requestType as OriginalRequestType,
          amount: amount.toString(),
          currency: currency as CurrencyCode,
          payment_method: "stripe",
          payment_reference: data.paymentIntentId,
          message: `Tip payment completed for ${driver}`,
        });

        if (response.error) {
          setStatus("error");
          setMessage(response.message);
        } else {
          setStatus("success");
        }
      } catch (err) {
        console.log("🚀 ~ verifyTip ~ err:", err);
        setStatus("error");
        setMessage("Tip verification failed");
      }
    }

    verifyTip();
  }, [amount, currency, driver, offerId, requestType, sessionId]);

  if (status === "loading")
    return (
      <div className="flex-center absolute top-0 left-0 z-10 size-full bg-white">
        <Loader2 className="h-16 w-16 animate-spin text-blue-600" />
      </div>
    );
  if (status === "error")
    return (
      <div className="rounded-md bg-red-100 p-4 text-center text-red-800">
        <p className="mb-2 font-semibold">Tip Payment Verification Failed</p>
        <p>{message}</p>
        <div className="mt-4 flex justify-center gap-2">
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </div>
      </div>
    );

  return null;
}
