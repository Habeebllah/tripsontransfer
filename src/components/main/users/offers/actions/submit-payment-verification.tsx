"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { createPaymentValidationAction } from "@/lib/actions/payment.action";

type SubmitPaymentVerificationProps = {
  sessionId: string;
  amount: number;
  requestType: RequestType;
  offerId: number;
  requestId: number;
};

export default function SubmitPaymentVerification({
  sessionId,
  amount,
  requestType,
  offerId,
  requestId,
}: SubmitPaymentVerificationProps) {
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [message, setMessage] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<string>("");

  const fetchPaymentMethod = useCallback(async () => {
    try {
      const res = await fetch(`/api/stripe/checkout?session_id=${sessionId}`);
      const data = await res.json();
      if (data.payment_intent) {
        setPaymentMethod(
          data.payment_intent.payment_method_types?.[0] || "unknown",
        );
      } else {
        setPaymentMethod("unknown");
      }
    } catch (err) {
      console.error("Failed to fetch payment method", err);
      setPaymentMethod("unknown");
    }
  }, [sessionId]);

  const validatePayment = useCallback(async () => {
    setStatus("loading");
    await fetchPaymentMethod();

    try {
      const payload: PaymentInfoPayload = {
        amount,
        request_type: requestType,
        offer_id: offerId,
        payment_reference: sessionId,
        payment_method: paymentMethod || "card",

        request_id: requestId,
      };

      const response = await createPaymentValidationAction(payload);

      if (response.error) {
        setStatus("error");
        setMessage(response.message || "Payment validation failed.");
      } else {
        setStatus("success");
        setMessage("Payment validated successfully!");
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
    sessionId,
    requestId,
    paymentMethod,
    fetchPaymentMethod,
  ]);

  useEffect(() => {
    if (!open) return;
    validatePayment();
  }, [open, validatePayment]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md">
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
              <div className="mt-4 flex gap-2 justify-center">
                <Button variant="outline" onClick={() => validatePayment()}>
                  Retry
                </Button>
                <Button onClick={() => setOpen(false)}>Close</Button>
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

        {status === "loading" && (
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
