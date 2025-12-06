import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import RideCard from "../ride-card";
import { getAllCarrierAvailableRidesApi } from "@/services/apis/carrier.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";

export default async function PastTab() {
  const rsp = await getAllCarrierAvailableRidesApi();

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

  const completedOrders = rideScheduledData.filter((ride) => {
    if (ride.status === "completed") {
      return ["completed"].includes(ride.status.toLowerCase());
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {completedOrders.length === 0 ? (
        <EmptyUI
          iconSource="/svgs/no-ride.svg"
          content="No trips yet"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        completedOrders.map((ride) => <RideCard ride={ride} key={ride.id} />)
      )}
    </div>
  );
}
