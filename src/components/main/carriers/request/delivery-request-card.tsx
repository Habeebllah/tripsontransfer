"use client"
import DownIcon from "@/components/icons/down-icon";
import { Clock4, Map } from "lucide-react";
import React from "react";
import BaseButton from "@/components/ui/buttons/base-button";
import { convertEstimatedTimeLine, formattedShortDate } from "@/helpers/date";
import { formatLabel } from "@/helpers/string";
import useInstantRequestTimeLeft from "@/hooks/use-instant-request-time-left";

const DeliveryRequestCard: React.FC<{
  data: DeliveryOffer;
}> = ({ data }) => {
  const { timeLeft, isExpired, formatCountDownTime } =
    useInstantRequestTimeLeft(`instant-delivery-ride-${data.book_id}`, 15 * 60);

  const {
    id,
    book_id,
    pickup_address,
    dropoff_address,
    is_instant,
    date,
    time,
    comment,
    package_type,
    distance,
    request_type,
    distance_unit,
    estimated_time,
    recommended_price,
    created_at,
  } = data;

  const query = new URLSearchParams({
    pickup: pickup_address,
    dropoff: dropoff_address,
    distance: distance.toString() ?? "",
    distance_unit: distance_unit ?? "",
    estimated_time: estimated_time ?? "",
    pickup_date: date,
    pickup_time: time,
    book_id,
    recommended_price,
    request_type,
    comment,
    package_type,
    created_at,
  }).toString();

  return (
    <div className="text-Grey-900 col-start gap-6 rounded-lg bg-white p-4 shadow-md">
      <div className="flex w-full items-start justify-between">
        <div className="col-start">
          <span className="text-sm font-semibold sm:text-base">
            {formattedShortDate(date)} &bull;{" "}
            <span className="font-medium">{time}</span>
          </span>
          <span className="text-Grey-500 text-xs font-normal">{book_id}</span>
        </div>
        <span className="bg-Secondary-900 rounded-full px-3 py-1.5 text-xs font-medium text-white select-none">
          {is_instant ? "Instant" : "Scheduled"} {formatLabel(request_type)}
        </span>
      </div>

      <div className="flex-start gap-4">
        <div className="flex flex-col items-center">
          <div className="flex-center size-6 rounded-full bg-[#028b1e] text-xs font-bold text-white">
            A
          </div>
          <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
            <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
          </div>
          <div className="flex-center size-6 rounded-full bg-[#bf2424] text-xs font-bold text-white">
            B
          </div>
        </div>
        <div className="col-start flex-1 gap-6">
          <div>
            <p className="text-Grey-400 text-xs font-medium sm:text-sm">
              Pickup
            </p>
            <p className="text-xs font-normal sm:text-sm md:text-base">
              {pickup_address}
            </p>
          </div>
          <div className="text-Aqua-300 flex items-center gap-4 text-xs font-semibold sm:text-sm">
            <span className="flex-start gap-1">
              <Map className="size-3 sm:size-4" /> {distance} {distance_unit}
            </span>
            <span className="flex-start gap-1">
              <Clock4 className="size-3 sm:size-4" />{" "}
              {convertEstimatedTimeLine(estimated_time ?? "")}
            </span>
          </div>
          <div>
            <p className="text-Grey-400 text-xs font-medium sm:text-sm">
              Drop-off
            </p>
            <p className="text-xs font-normal sm:text-sm md:text-base">
              {dropoff_address}
            </p>
          </div>
        </div>
      </div>

      <div>
        <p className="text-Grey-400 text-xs font-medium sm:text-sm">
          Package Type
        </p>
        <p className="text-xs font-normal sm:text-sm md:text-base">
          {package_type}
        </p>
      </div>
      <div>
        <p className="text-Grey-400 text-xs font-medium sm:text-sm">Comment</p>
        <p className="text-xs font-normal sm:text-sm md:text-base">{comment}</p>
      </div>

      <BaseButton
        href={`/carrier/request/offer/${id}?${query}`}
        className="bg-Grey-900! hover:bg-Grey-90!"
      >
        {is_instant
          ? isExpired
            ? "Offer Price"
            : `Offer needed within ${formatCountDownTime(timeLeft)}`
          : "Offer Price"}
      </BaseButton>
    </div>
  );
};

export default DeliveryRequestCard;
