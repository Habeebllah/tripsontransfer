import { getCurrencySymbol } from "@/lib/currency";

interface EarningsSummaryProps {
  earnings: PayoutSummary;
}

export function EarningsSummary({ earnings }: EarningsSummaryProps) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-Grey-500 text-sm">Total Earnings</p>
        <p className="text-Grey-900 text-2xl font-semibold">
          {getCurrencySymbol(earnings.currency)} {earnings.total_earnings}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-start gap-2">
          <div className="bg-Primary-300 mt-1.5 size-2 rounded-full" />
          <div>
            <p className="text-Grey-500 text-sm">Tips</p>
            <p className="text-Grey-900 text-lg font-semibold">
              {getCurrencySymbol(earnings.currency)} {earnings.total_tips}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div className="bg-Secondary-700 mt-1.5 size-2 rounded-full" />
          <div>
            <p className="text-Grey-500 text-sm">Delivery</p>
            <p className="text-Grey-900 text-lg font-semibold">
              {getCurrencySymbol(earnings.currency)}{" "}
              {earnings.completed_payouts}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
