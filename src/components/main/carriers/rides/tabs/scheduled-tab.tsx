import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import RideCard from "../ride-card";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllDriverScheduledOfferApi } from "@/services/apis/carrier-ride.api";

export default async function ScheduledTab() {
  const rsp = await getAllDriverScheduledOfferApi();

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

  const rideScheduledData = rsp.body.results;

  return (
    <div className="space-y-6 pb-20">
      {rideScheduledData.length === 0 ? (
        <EmptyUI
          iconSource="/svgs/no-ride.svg"
          content="No trips yet"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        rideScheduledData.map((ride) => (
          <RideCard ride={ride} key={ride.offer_id} />
        ))
      )}
    </div>
  );
}
