import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { rideCards } from "@/mocks/offers";
import RideCard from "../ride-card";

export default function ScheduledTab() {
  return (
    <div className="space-y-6 pb-20 ">
      {rideCards.length === 0 ? (
        <EmptyUI
          iconSource="/svgs/no-ride.svg"
          content="No trips yet"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        rideCards.map((ride, idx) => (
          <RideCard {...ride} key={idx} />
        ))
      )}
    </div>
  );
}
