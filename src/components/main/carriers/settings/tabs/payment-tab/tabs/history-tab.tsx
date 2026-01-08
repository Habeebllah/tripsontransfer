import { Badge } from "@/components/ui/badge";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { StatusColorsMap } from "@/helpers/status";
import { formatLabel, getFirstName } from "@/helpers/string";
import { getCurrencySymbol } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { getRideEarningHistoryApi } from "@/services/apis/payout.api";

export default async function HistoryTab() {
  const rsp = await getRideEarningHistoryApi();

  if (!rsp.ok) {
    const errorDetails = {
      code: rsp.body.code,
      message: rsp.body.message,
      description: rsp.body.message,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const histories = rsp.body;

  return (
    <div className="col-start w-full gap-4">
      {histories.length === 0 ? (
        <EmptyUI content="No payment history yet" />
      ) : (
        histories.map((item) => (
          <div
            key={item.id}
            className="border-Grey-50 w-full rounded-xl border bg-white shadow-sm"
          >
            {/* Header */}
            <div className="flex-between border-Grey-50 mb-3 border-b px-3 py-4">
              <div className="col-start gap-1">
                <h3 className="text-sm font-medium md:text-base">
                  {getFirstName(item.driver_name)}
                </h3>
                <p className="text-Grey-500 text-xs">
                  {new Date(item.created_at).toLocaleDateString()} •{" "}
                  {new Date(item.created_at).toLocaleTimeString()}
                </p>
              </div>

              <div className="flex flex-col items-end justify-end gap-1">
                <p className="text-Grey-500 text-xs text-end">{item.payout_id}</p>
                <Badge
                  className={cn(
                    "rounded-lg px-2 py-1 text-xs font-semibold capitalize",
                    StatusColorsMap[
                      item.status_display.toLowerCase() as keyof typeof StatusColorsMap
                    ],
                  )}
                >
                  {formatLabel(item.status_display)}
                </Badge>
              </div>
            </div>

            {/* Payment Info */}
            <div className="flex-between px-4 pb-4">
              <div className="col-start gap-1">
                <span className="text-Grey-600 text-xs">Payout method</span>
                <span className="text-sm font-medium text-black">
                  {item.payout_method_display}
                </span>
                <span className="text-Grey-400 text-xs">
                  {item.payout_account}
                </span>
              </div>

              {/* Amount */}
              <div className="text-right">
                <p className="text-sm font-semibold text-black flex-center">
                  {getCurrencySymbol(item.currency as CurrencyCode)}{" "}
                  {item.amount}
                </p>
                <p className="text-Grey-500x text-xs">
                  {item.earnings_items_count} trips
                </p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
