"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PaymentAccount } from "../types";
import { SiPaypal, SiPayoneer } from "react-icons/si";
import { BadgeCheck, Loader2 } from "lucide-react";
import { createPayoutAction } from "@/lib/actions/payout.action";
import { showToast } from "@/lib/toast";

interface PayoutDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currency: string;
  account: PaymentAccount;
}

export function PayoutDetailsModal({
  open,
  onOpenChange,
  currency,
  account,
}: PayoutDetailsModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  if (!account) return null;

  const PaymentIcon = account.method === "paypal" ? SiPaypal : SiPayoneer;
  const iconColor = account.method === "paypal" ? "#003087" : "#FF4800";
  const label =
    account.method === "paypal" ? "PayPal Email" : "Payoneer Account";

  const handleRequestPayout = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await createPayoutAction({
        payout_method: account.method as "paypal" | "payoneer",
        currency: currency as CurrencyCode,
      });

      if (response.error) {
        showToast(response.message || "Failed to request payout", "error");
        return;
      }

      showToast(response.message || "Payout requested successfully", "success");
      router.push("/carrier/settings?tab=payment&query=history");
      onOpenChange(false);
    } catch {
      showToast("Something went wrong", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-4">
            <div className="bg-Grey-50 border-Grey-100 flex size-12 shrink-0 items-center justify-center rounded-full border">
              <PaymentIcon className="size-6" style={{ color: iconColor }} />
            </div>
            <div className="space-y-1 text-left">
              <AlertDialogTitle>Confirm Payout Details</AlertDialogTitle>
              <AlertDialogDescription>
                Review your payout details for your {account.method} account.
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>
        <div className="py-2">
          <div className="bg-Grey-50 border-Grey-200 flex flex-col gap-1 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <span className="text-Grey-500 text-xs font-medium tracking-wider uppercase">
                {label}
              </span>
              {account.verified && (
                <div className="bg-Green-50 border-Green-200 text-Green-700 flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium">
                  <BadgeCheck className="size-3" />
                  VERIFIED
                </div>
              )}
            </div>
            <p className="text-Grey-900 text-base font-medium break-all">
              {account.email}
            </p>
          </div>
          <p className="text-Grey-500 mt-3 text-xs">
            Payout will be processed in{" "}
            <span className="text-Grey-900 font-medium">{currency}</span>.
          </p>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleRequestPayout} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
            Request Payout
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
