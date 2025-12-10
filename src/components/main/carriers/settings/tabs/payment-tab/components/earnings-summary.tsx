import type { EarningsData } from "../types";

interface EarningsSummaryProps {
  earnings: EarningsData;
}

export function EarningsSummary({ earnings }: EarningsSummaryProps) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-Grey-500">Total Earnings</p>
        <p className="text-2xl font-semibold text-Grey-900">
          ${earnings.totalEarnings.toFixed(2)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-start gap-2">
          <div className="mt-1.5 size-2 rounded-full bg-Primary-300" />
          <div>
            <p className="text-sm text-Grey-500">Tips</p>
            <p className="text-lg font-semibold text-Grey-900">
              ${earnings.tips.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div className="mt-1.5 size-2 rounded-full bg-Secondary-700" />
          <div>
            <p className="text-sm text-Grey-500">Delivery</p>
            <p className="text-lg font-semibold text-Grey-900">
              ${earnings.delivery.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}