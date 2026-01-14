"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import {
  createPaymentPayPalValidationAction,
  createPaymentValidationAction,
} from "@/lib/actions/payment.action";
import { useRouter } from "next/navigation";

type SubmitPaymentVerificationProps = {
  provider: "stripe" | "paypal";
  orderId?: string;
  sessionId: string;
  amount: number;
  requestType: RequestType;
  offerId: number;
  requestId: number;
  currency: string;
};

export default function SubmitPaymentVerification({
  sessionId,
  amount,
  requestType,
  offerId,
  requestId,
  orderId,
  provider,
  currency,
}: SubmitPaymentVerificationProps) {
  const { push } = useRouter();
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [message, setMessage] = useState<string>("");

  const fetchPaymentDetails = useCallback(async () => {
    if (provider === "stripe") {
      const res = await fetch(`/api/stripe/session?session_id=${sessionId}`);
      const data = await res.json();

      return {
        paymentReference: data.paymentIntentId,
        paymentMethod: data.paymentMethod ?? "card",
      };
    }

    // PAYPAL
    const res = await fetch("/api/paypal/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderID: orderId }),
    });

    const data = await res.json();

    return {
      paymentReference: data.captureId,
      paymentMethod: "paypal",
    };
  }, [provider, sessionId, orderId]);

  const validatePayment = useCallback(async () => {
    setStatus("loading");

    try {
      const { paymentReference, paymentMethod } = await fetchPaymentDetails();

      if (provider === "stripe") {
        const payload: PaymentInfoPayload = {
          amount,
          request_type: requestType,
          offer_id: offerId,
          payment_reference: paymentReference,
          payment_method: paymentMethod,
          request_id: requestId,
        };

        const response = await createPaymentValidationAction(payload);

        if (response.error) {
          setStatus("error");
          setMessage(response.message || "Payment validation failed.");
        } else {
          setOpen(false);
          setStatus("success");
          setMessage("Payment validated successfully!");
        }
      } else {
        const payload: PaypalPaymentInfoPayload = {
          request_type: requestType,
          request_id: requestId,
          offer_id: offerId,
          payment_reference: paymentReference,
          currency: currency.toLocaleLowerCase() ?? "usd",
          amount,
        };
        const response = await createPaymentPayPalValidationAction(payload);

        if (response.error) {
          setStatus("error");
          setMessage(response.message || "Payment validation failed.");
        } else {
          setOpen(false);
          setStatus("success");
          setMessage("Payment validated successfully!");
        }
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setMessage("An error occurred during payment validation.");
    }
  }, [
    amount,
    requestType,
    offerId,
    requestId,
    fetchPaymentDetails,
    currency,
    provider,
  ]);

  useEffect(() => {
    if (!open) return;
    validatePayment();
  }, [open, validatePayment]);

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (status === "success") {
          setOpen(isOpen);
        }
      }}
    >
      <DialogContent className="max-h-[89vh] max-w-md overflow-auto">
        <DialogHeader>
          <DialogTitle>Payment Verification</DialogTitle>
          <DialogDescription>
            {status === "loading" && "Processing your payment, please wait..."}
            {status === "success" && "Payment successfully verified!"}
            {status === "error" && "Something went wrong."}
          </DialogDescription>
        </DialogHeader>

        <div className="my-6 flex items-center justify-center">
          {status === "loading" && (
            <Loader2 className="h-16 w-16 animate-spin text-blue-600" />
          )}
          {status === "error" && (
            <div className="rounded-md bg-red-100 p-4 text-center text-red-800">
              <p className="mb-2 font-semibold">Payment Verification Failed</p>
              <p>{message}</p>
              <div className="mt-4 flex justify-center gap-2">
                <Button variant="outline" onClick={() => validatePayment()}>
                  Retry
                </Button>
                <Button onClick={() => push("/support")}>Get help</Button>
              </div>
            </div>
          )}
          {status === "success" && (
            <div className="rounded-md bg-green-100 p-4 text-center text-green-800">
              <p>{message}</p>
              <Button className="mt-4" onClick={() => setOpen(false)}>
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
