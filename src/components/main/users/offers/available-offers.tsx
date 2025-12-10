"use client";

import { useEffect, useState } from "react";
import CancelAction from "./actions/cancel-action";
import AwaitingLoader from "./awaiting-loader";
import RenderTitle from "./render-title";
import RenderingAvailableOffers from "./rendering-available-offers";

type AvailableOffersProps = {
  offers: TripOffer[];
  offers_count: number;
  vehicle_category_details: VehicleCategory;
};

export default function AvailableOffers({
  offers,
  offers_count,
  vehicle_category_details
}: AvailableOffersProps) {
  const [isAwaiting, setIsAwaiting] = useState(true);

  useEffect(() => {
    const awaiting = setTimeout(() => {
      setIsAwaiting(false);
    }, 5000);

    return () => {
      clearTimeout(awaiting);
    };
  }, []);

  return (
    <div className="col-start border-Grey-50 w-full gap-5 rounded-xl border bg-white shadow-md">
      <div className="border-Grey-50 flex-between w-full border-b px-2 py-4 pb-2 md:px-4">
        <RenderTitle isAwaiting={isAwaiting} offers_count={offers_count} />
        <CancelAction />
      </div>
      <div className="w-full p-2 md:p-4">
        {isAwaiting ? <AwaitingLoader /> : <RenderingAvailableOffers offers={offers} vehicle_category_details={vehicle_category_details} />}
      </div>
    </div>
  );
}
