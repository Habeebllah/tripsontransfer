import BaseButton from "@/components/ui/buttons/base-button";
import RequestCard from "../request-card";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { CARRIER_TAB_FILTERS } from "@/mocks/constants";
import { getAllAvailableRequestsApi } from "@/services/apis/carrier.api";
import { cn } from "@/lib/utils";
import HourlyRequestTab from "./hourly-request-tab";
import DeliveryRequestTab from "./delivery-request-tab";

export default async function NewRequestTab({
  currentTab,
  currentType,
}: {
  currentTab: RequestParamsType;
  currentType: RequestType;
}) {
  const rsp = await getAllAvailableRequestsApi();
  console.log("🚀 ~ NewRequestTab ~ rsp:", rsp);

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const newRequestData = rsp.body.ride_offers;
  console.log("🚀 ~ NewRequestTab ~ newRequestData:", newRequestData);

  const renderTypeUi = () => {
    switch (currentType) {
      case "ride_offer":
        return (
          <div className="w-full space-y-6">
            {newRequestData.map((request) => (
              <RequestCard data={request} key={request.id} />
            ))}
          </div>
        );
      case "hourly_ride":
        return <HourlyRequestTab />;
      case "delivery":
        return <DeliveryRequestTab />;
      default:
        return <div>Not a valid tab option</div>;
    }
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      <div className="flex-start w-full gap-4">
        {CARRIER_TAB_FILTERS.map((request, idx) => (
          <BaseButton
            href={`/carrier/request?tab=${currentTab}&type=${request.tab}`}
            key={idx}
            className={cn(
              "w-fit! rounded-full! border px-2 py-2! text-sm font-semibold sm:px-6! sm:text-base",
              request.tab === currentType
                ? "border-Aqua-300 bg-Aqua-300! text-white!"
                : "text-Grey-300! border-Grey-200! hover:text-Aqua-300! hover:border-Aqua-300! bg-transparent!",
            )}
          >
            {request.text}
          </BaseButton>
        ))}
      </div>
      {newRequestData.length === 0 ? (
        <EmptyUI
          content="No request is available currently"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        <div>{renderTypeUi()}</div>
      )}
    </div>
  );
}
