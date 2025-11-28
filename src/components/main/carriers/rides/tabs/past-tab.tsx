import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { pastRideCards } from "@/mocks/offers";
import RideCard from "../ride-card";

export default function PastTab() {
  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {pastRideCards.length === 0 ? (
        <EmptyUI
          iconSource="/svgs/no-ride.svg"
          content="No trips yet"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        pastRideCards.map((ride, idx) => <RideCard {...ride} key={idx} />)
      )}
    </div>
  );
}
