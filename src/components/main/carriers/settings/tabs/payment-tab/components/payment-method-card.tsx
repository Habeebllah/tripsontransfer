"use client";

import { SiPaypal, SiPayoneer } from "react-icons/si";
import { BadgeCheck, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PaymentAccount } from "../types";
import Image from "next/image";

interface PaymentMethodCardProps {
  account: PaymentAccount | null;
  onLinkClick?: () => void;
  onPayoutClick?: (account: PaymentAccount) => void;
}

export function PaymentMethodCard({
  account,
  onLinkClick,
  onPayoutClick,
}: PaymentMethodCardProps) {
  if (!account) {
    return (
      <button
        onClick={onLinkClick}
        className="bg-Primary-0 hover:bg-Primary-200/80 mt-4 flex w-full items-center justify-between rounded-lg px-4 py-2 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Image src={`/svgs/wallet.svg`} alt="wallet" width={24} height={24} />
          <span className="text-Grey-900 text-sm font-normal">
            Click here to link your preferred payout account
          </span>
        </div>
        <ChevronRight className="text-Grey-600 size-5" />
      </button>
    );
  }

  const PaymentIcon = account.method === "paypal" ? SiPaypal : SiPayoneer;
  const iconColor = account.method === "paypal" ? "#003087" : "#FF4800";

  return (
    <button
      onClick={() => onPayoutClick && onPayoutClick(account)}
      className="border-Grey-100 hover:bg-Grey-25 flex w-full items-center justify-between rounded-lg border bg-white p-4 transition-colors"
    >
      <div className="flex items-center gap-3">
        <PaymentIcon className="size-6 shrink-0" style={{ color: iconColor }} />
        <div className="flex flex-col items-start gap-1">
          <span className="text-Grey-900 text-sm font-medium">
            {account.email}
          </span>
          {account.verified && (
            <Badge
              variant="outline"
              className="border-Green-400 bg-Green-0 text-Green-400 gap-1"
            >
              <BadgeCheck className="size-3" />
              Verified
            </Badge>
          )}
        </div>
      </div>
      <ChevronRight className="text-Grey-600 size-5" />
    </button>
  );
}
