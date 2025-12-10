"use client";

import { useState } from "react";
import { SiPaypal, SiPayoneer } from "react-icons/si";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PaymentMethod } from "../types";

interface LinkPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLinkAccount: (method: PaymentMethod) => void;
}

export function LinkPaymentModal({
  open,
  onOpenChange,
  onLinkAccount,
}: LinkPaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(
    null,
  );

  const handleLinkAccount = () => {
    if (selectedMethod) {
      onLinkAccount(selectedMethod);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Preferred payout method</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          {/* Payoneer Option */}
          <button
            onClick={() => setSelectedMethod("payoneer")}
            className={cn(
              "flex items-center gap-3 rounded-lg border p-4 transition-all hover:border-Primary-800",
              selectedMethod === "payoneer"
                ? "border-Primary-800 bg-Primary-0"
                : "border-Grey-100",
            )}
          >
            <div
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                selectedMethod === "payoneer"
                  ? "border-Primary-800"
                  : "border-Grey-300",
              )}
            >
              {selectedMethod === "payoneer" && (
                <div className="size-2.5 rounded-full bg-Primary-800" />
              )}
            </div>
            <SiPayoneer className="size-6 shrink-0" style={{ color: "#FF4800" }} />
            <span className="text-sm font-medium">Payoneer</span>
          </button>

          {/* PayPal Option */}
          <button
            onClick={() => setSelectedMethod("paypal")}
            className={cn(
              "flex items-center gap-3 rounded-lg border p-4 transition-all hover:border-Primary-800",
              selectedMethod === "paypal"
                ? "border-Primary-800 bg-Primary-0"
                : "border-Grey-100",
            )}
          >
            <div
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                selectedMethod === "paypal"
                  ? "border-Primary-800"
                  : "border-Grey-300",
              )}
            >
              {selectedMethod === "paypal" && (
                <div className="size-2.5 rounded-full bg-Primary-800" />
              )}
            </div>
            <SiPaypal className="size-6 shrink-0" style={{ color: "#003087" }} />
            <span className="text-sm font-medium">PayPal</span>
          </button>
        </div>

        <Button
          onClick={handleLinkAccount}
          disabled={!selectedMethod}
          className="mt-2 w-full bg-Grey-900 hover:bg-Grey-800"
        >
          Link Account
        </Button>
      </DialogContent>
    </Dialog>
  );
}