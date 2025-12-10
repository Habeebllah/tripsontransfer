import PaymentTabs from "./payment-tabs";
import HistoryTab from "./tabs/history-tab";
import OverviewTab from "./tabs/overview-tab";

export default function PaymentTab({
  currentQuery,
}: {
  currentQuery?: string;
}) {
  const renderUi = () => {
    switch (currentQuery) {
      case "overview":
        return <OverviewTab />;
      case "history":
        return <HistoryTab />;
      default:
        return <div>Not a valid tab option</div>;
    }
  };

  return (
    <div className="col-center w-full gap-6">
      <h2 className="text-xl font-semibold text-black">Payment</h2>
      <PaymentTabs
        currentTab={(currentQuery || "overview") as RequestParamsType}
      />
      <div className="w-full">{renderUi()}</div>
    </div>
  );
}
