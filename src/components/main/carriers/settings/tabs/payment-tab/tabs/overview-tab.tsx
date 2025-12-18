"use client";

import { useState } from "react";
import { PaymentMethodCard } from "../components/payment-method-card";
import { EarningsSummary } from "../components/earnings-summary";
import { EarningsChart } from "../components/earnings-chart";
import { LinkPaymentModal } from "../modal/link-payment-modal";
import { useApplication } from "@/context/application-context";

export default function OverviewTab() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { currency } = useApplication();

  return (
    <div className="col-start w-full space-y-6">
      <div className="border-Grey-100 col-start w-full rounded-lg border">
        <div className="border-Grey-500 flex-between w-full border-b px-4 py-2">
          <h2 className="text-Grey-900 text-xl font-semibold">
            {currency.code} ({currency.symbol})
          </h2>
          <button className="text-Primary-800 hover:text-Primary-900 text-sm font-medium">
            Change
          </button>
        </div>
        <div className="col-start gap-1 px-4 pt-2 pb-4">
          <div className="mt-1 flex items-center gap-2">
            <div className="bg-Red-100 size-2 rounded-full" />
            <span className="text-Grey-500 text-sm">Pending Earnings</span>
          </div>
          <p className="text-Grey-900 mt-1 text-2xl font-bold">
            {currency.symbol} 0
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

      {/* Summary Section */}
      <div className="w-full">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-Grey-900 text-sm font-medium md:text-base">
            Summary
          </h3>
          <button className="text-Grey-600 hover:text-Grey-900 flex items-center gap-1 text-sm">
            Last 7 days
            <svg
              className="size-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        <div className="border-Grey-100 rounded-lg border bg-white p-6">
          <EarningsSummary
            earnings={{
              totalEarnings: 0,
              tips: 0,
              delivery: 0,
            }}
          />
          <div className="mt-6">
            <EarningsChart data={[]} />
          </div>
        </div>
      </div>

      <LinkPaymentModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
