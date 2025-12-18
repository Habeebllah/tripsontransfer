import { useApplication } from "@/context/application-context";
import type { EarningsData } from "../types";

interface EarningsSummaryProps {
  earnings: EarningsData;
}

export function EarningsSummary({ earnings }: EarningsSummaryProps) {
  const { currency } = useApplication();

  return (
    <div className="space-y-4">
      <div>
        <p className="text-Grey-500 text-sm">Total Earnings</p>
        <p className="text-Grey-900 text-2xl font-semibold">
          {currency.symbol} {earnings.totalEarnings.toFixed(2)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-start gap-2">
          <div className="bg-Primary-300 mt-1.5 size-2 rounded-full" />
          <div>
            <p className="text-Grey-500 text-sm">Tips</p>
            <p className="text-Grey-900 text-lg font-semibold">
              {currency.symbol} {earnings.tips.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div className="bg-Secondary-700 mt-1.5 size-2 rounded-full" />
          <div>
            <p className="text-Grey-500 text-sm">Delivery</p>
            <p className="text-Grey-900 text-lg font-semibold">
              {currency.symbol} {earnings.delivery.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
