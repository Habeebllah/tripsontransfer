"use client";
import { useState } from "react";
import { PaymentMethodCard } from "./payment-method-card";
import { LinkPaymentModal } from "../modal/link-payment-modal";
import { getCurrencySymbol } from "@/lib/currency";

export default function PaymentOverview({
  summary,
}: {
  summary: PayoutSummary;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="w-full space-y-5">
      <div className="border-Grey-100 col-start w-full rounded-lg border">
        <div className="border-Grey-500 flex-between w-full border-b px-4 py-2">
          <h2 className="text-Grey-900 text-xl font-semibold">
            {summary.currency} ({getCurrencySymbol(summary.currency)})
          </h2>
          {/* <button className="text-Primary-800 hover:text-Primary-900 text-sm font-medium">
            Change
          </button> */}
        </div>
        <div className="col-start gap-1 px-4 pt-2 pb-4">
          <div className="mt-1 flex items-center gap-2">
            <div className="bg-Red-100 size-2 rounded-full" />
            <span className="text-Grey-500 text-sm">Pending Earnings</span>
          </div>
          <p className="text-Grey-900 mt-1 text-2xl font-bold">
            {getCurrencySymbol(summary.currency)} {summary.pending_earnings}
          </p>
        </div>
      </div>

      <div className="border-Grey-100 col-start w-full rounded-lg border px-4 py-2">
        <h3 className="text-Grey-900 mb-3 text-sm font-medium">
          Payout Method
        </h3>
        <PaymentMethodCard
          account={null}
          onLinkClick={() => setIsModalOpen(true)}
        />
        <p className="text-Grey-500 mt-2 text-xs">
          All payments are automatically sent to your default payout method.
        </p>
      </div>

      <LinkPaymentModal open={isModalOpen} onOpenChange={setIsModalOpen} currency={summary.currency} />
    </div>
  );
}
