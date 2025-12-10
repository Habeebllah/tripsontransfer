import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllDriverHourlyOffersApi } from "@/services/apis/ride.api";
import HourlyRequestOfferCard from "../hourly-request-offer-card";

export default async function HourlyOfferRequestTab() {
  const rsp = await getAllDriverHourlyOffersApi();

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

  const newHourlyRequestData = rsp.body.results;

  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {newHourlyRequestData.length === 0 ? (
        <EmptyUI
          content="No request is available currently"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        newHourlyRequestData.map((request) => (
          <HourlyRequestOfferCard offer={request} key={request.id} />
        ))
      )}
    </div>
  );
}
