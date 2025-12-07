import RequestTabs from "@/components/main/carriers/request/request-tabs";
import DeliveryRequestTab from "@/components/main/carriers/request/tabs/delivery-request-tab";
import HourlyRequestTab from "@/components/main/carriers/request/tabs/hourly-request-tab";
import MyRequestOfferTab from "@/components/main/carriers/request/tabs/my-request-offer-tab";
import NewRequestTab from "@/components/main/carriers/request/tabs/new-request-tab";
import BaseButton from "@/components/ui/buttons/base-button";
import { cn } from "@/lib/utils";
import { CARRIER_TAB_FILTERS } from "@/mocks/constants";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "Carrier - Request",
};

export default function Page(props: {
  searchParams: Promise<{
    tab: RequestParamsType;
  }>;
}) {
  const { tab } = use(props.searchParams);
  const currentTab = tab || "new-request";

  const renderUi = () => {
    switch (currentTab) {
      case "new-request":
        return <NewRequestTab />;
      case "hourly-request":
        return <HourlyRequestTab />;
      case "delivery-request":
        return <DeliveryRequestTab />;
      case "my-request-offer":
        return <MyRequestOfferTab />;
      default:
        return <div>Not a valid tab option</div>;
    }
  };

  return (
    <section className="col-start w-full gap-6 px-4 pt-4 pb-5 md:px-6">
      <RequestTabs currentTab={currentTab} />
      <div className="flex-start w-full gap-4">
        {CARRIER_TAB_FILTERS.map((request, idx) => (
          <BaseButton
            href={`/carrier/request?tab=${request.tab}`}
            key={idx}
            className={cn(
              "w-fit! rounded-full! border px-6! py-2! text-sm font-semibold sm:text-base",
              request.tab === currentTab
                ? "border-Aqua-300 bg-Aqua-300! text-white!"
                : "text-Grey-300! border-Grey-200! hover:text-Aqua-300! hover:border-Aqua-300! bg-transparent!",
            )}
          >
            {request.text}
          </BaseButton>
        ))}
      </div>
      <div className="w-full">{renderUi()}</div>
    </section>
  );
}
