"use client";
import DownIcon from "@/components/icons/down-icon";
import { Clock4, Map, User } from "lucide-react";
import React from "react";
import BaseButton from "@/components/ui/buttons/base-button";
import { formattedShortDate } from "@/helpers/date";
import {
  formatLabel,
  multiplyDistanceByTwo,
  multiplyEstimatedTimeByTwo,
} from "@/helpers/string";
import useInstantRequestTimeLeft from "@/hooks/use-instant-request-time-left";
import { cn } from "@/lib/utils";

const RequestCard: React.FC<{
  data: RideOffer;
}> = ({ data }) => {
  const { timeLeft, isExpired, formatCountDownTime } =
    useInstantRequestTimeLeft(`instant-offer-${data.book_id}`, 15 * 60);

  const {
    id,
    book_id,
    pickup,
    dropoff,
    pickup_date,
    pickup_time,
    dropoff_date,
    dropoff_time,
    kids,
    adults,
    luggage,
    vehicle_category_name,
    vehicle_category_info,
    recommended_price,
    distance,
    estimated_time,
    distance_unit,
    created_at,
    request_type,
    is_instant,
  } = data;

  const query = new URLSearchParams({
    pickup,
    dropoff,
    dropoff_date: dropoff_date ?? "",
    dropoff_time: dropoff_time ?? "",
    distance: distance.toString(),
    distance_unit: distance_unit ?? "",
    estimated_time: estimated_time ?? "",
    adults: adults.toString(),
    kids: kids.toString() ?? "",
    luggage: luggage.toString() ?? "",
    vehicle_category_name,
    created_at,
    pickup_date,
    pickup_time,
    book_id,
    recommended_price,
    request_type,
  }).toString();

  return (
    <div className="text-Grey-900 col-start gap-6 rounded-lg bg-white px-2 py-4 shadow-md sm:p-4">
      <div className="flex w-full items-start justify-between">
        <div className="col-start">
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-semibold">
              {formattedShortDate(pickup_date)} &bull; {pickup_time}
            </span>
            {dropoff_date && dropoff_time && (
              <span className="text-sm font-semibold">
                <span className="text-Grey-400 text-xs font-normal">
                  Return
                </span>{" "}
                {formattedShortDate(dropoff_date)} &bull; {dropoff_time}
              </span>
            )}
          </div>
          <span className="text-Grey-500 text-xs font-normal">{book_id}</span>
        </div>
        <span className="bg-Secondary-900 truncate rounded-full px-2 py-1.5 text-xs font-medium text-white select-none sm:px-3">
          {is_instant ? "Instant" : "Scheduled"} {formatLabel(request_type)}
        </span>
      </div>

      <div className="flex-start gap-4">
        <div className="flex flex-col items-center">
          <div className="flex-center bg-Aqua-300 size-6 rounded-full text-xs font-bold text-white">
            A
          </div>
          {dropoff_time && dropoff_time.length > 0 ? (
            <div className="flex-start gap-3">
              <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
                <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
              </div>
              <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
                <DownIcon className="text-Aqua-300 absolute -top-2 -left-[7px] rotate-180" />
              </div>
            </div>
          ) : (
            <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
              <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
            </div>
          )}
          <div className="flex-center bg-Primary-300 size-6 rounded-full text-xs font-bold text-white">
            B
          </div>
        </div>
        <div className="col-start flex-1 gap-6">
          <div>
            <p className="text-Grey-400 text-xs font-medium sm:text-sm">
              Pickup
            </p>
            <p className="text-xs font-normal sm:text-sm md:text-base">
              {pickup}
            </p>
          </div>
          <div className="text-Aqua-300 flex items-center gap-4 text-xs font-semibold sm:text-sm">
            <span className="flex-start gap-1">
              <Map className="size-3 sm:size-4" />{" "}
              {dropoff_date && dropoff_date.length > 0
                ? multiplyDistanceByTwo(distance, distance_unit)
                : `${distance} ${distance_unit}`}
            </span>
            <span className="flex-start gap-1">
              <Clock4 className="size-3 sm:size-4" />{" "}
              {dropoff_date && dropoff_date.length > 0
                ? multiplyEstimatedTimeByTwo(estimated_time ?? "-")
                : estimated_time}
            </span>
          </div>
          <div>
            <p className="text-Grey-400 text-xs font-medium sm:text-sm">
              Drop-off
            </p>
            <p className="text-xs font-normal sm:text-sm md:text-base">
              {dropoff}
            </p>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-between">
        <span className="text-sm font-medium sm:text-base">
          {vehicle_category_info.name}
        </span>
        <span className="flex items-center gap-1 text-sm font-semibold">
          <User className="size-3 sm:size-4" /> x
          {vehicle_category_info.no_of_passengers}
        </span>
      </div>

      <BaseButton
        href={`/carrier/request/offer/${id}?${query}`}
        disabled={is_instant && !isExpired}
        className={cn(
          "bg-Grey-900!",
          is_instant && !isExpired
            ? "cursor-not-allowed opacity-50"
            : "hover:bg-Grey-90!",
        )}
      >
        {is_instant
          ? isExpired
            ? "Offer Price"
            : `Offer will be available in ${formatCountDownTime(timeLeft)}`
          : "Offer Price"}
      </BaseButton>
    </div>
  );
};

export default RequestCard;
