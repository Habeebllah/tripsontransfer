import { EarningsSummary } from "../components/earnings-summary";
import { EarningsChart } from "../components/earnings-chart";
import PaymentOverview from "../components/payment-overview";
import {
  getPayoneerPaymentMethodApi,
  getPaypalPaymentMethodApi,
  getRideEarningListApi,
  getRideEarningSummaryApi,
} from "@/services/apis/payout.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { groupEarningsByDate } from "@/helpers/date";

export default async function OverviewTab() {
  const [earning, summary, paypalPayout, payoneerPayout] = await Promise.all([
    getRideEarningListApi(),
    getRideEarningSummaryApi(),
    getPaypalPaymentMethodApi(),
    getPayoneerPaymentMethodApi(),
  ]);

  const earningsChartData = earning.ok ? groupEarningsByDate(earning.body) : [];
  const currency = earning.ok ? (earning.body[0]?.currency ?? "USD") : "USD";

  return (
    <div className="col-start w-full space-y-6">
      {!summary.ok ? (
        <ErrorUI
          code={summary.body.code}
          message={summary.body.message}
          description={summary.body.description}
        />
      ) : (
        <PaymentOverview
          summary={summary.body}
          paypalPayment={
            paypalPayout.ok === true ? paypalPayout.body.data : null
          }
          payoneerPayment={
            payoneerPayout.ok === true ? payoneerPayout.body.data : null
          }
        />
      )}

      <div className="w-full">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-Grey-900 text-sm font-medium md:text-base">
            Summary
          </h3>
        </div>

        <div className="border-Grey-100 rounded-lg border bg-white p-6">
          {!summary.ok ? (
            <ErrorUI
              code={summary.body.code}
              message={summary.body.message}
              description={summary.body.description}
            />
          ) : (
            <EarningsSummary earnings={summary.body} />
          )}
          <div className="mt-6">
            <EarningsChart data={earningsChartData} currency={currency} />
          </div>
        </div>
      </div>
    </div>
  );
}
