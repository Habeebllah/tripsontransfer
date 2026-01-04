import BaseButton from "@/components/ui/buttons/base-button";
import React from "react";
import NoShowProofAction from "../actions/no-show-proof-action";

export default function InProgressModal({ data }: { data: DriverOffer }) {
  console.log("🚀 ~ InProgressModal ~ data:", data)
  return (
    <div className="border-Grey-100 flex w-full flex-col items-start justify-start gap-4 rounded-xl border bg-white p-4">
      <div className="col-start gap-2">
        <h2 className="text-Grey-900 text-xl font-medium md:text-2xl">
          Awaiting Passenger
        </h2>
        <p className="text-Grey-400 text-sm font-normal md:text-base">
          Get directions to the pickup location or confirm that you have arrived
        </p>
      </div>
      <div className="flex-between w-full gap-4">
        <BaseButton
          href={`/carrier/rides/${data.offer_id}/destination-direction?offer_type=${data.offer_type}`}
          className="bg-Grey-900! hover:bg-Grey-900/70!"
        >
          Direction to destination
        </BaseButton>
        <NoShowProofAction data={data} />
      </div>
    </div>
  );
}
