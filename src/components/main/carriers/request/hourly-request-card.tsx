"use client";
import DownIcon from "@/components/icons/down-icon";
import { Clock4, User } from "lucide-react";
import React from "react";
import BaseButton from "@/components/ui/buttons/base-button";
import { formattedShortDate } from "@/helpers/date";
import { formatLabel, multiplyEstimatedTimeByTwo } from "@/helpers/string";
import useInstantRequestTimeLeft from "@/hooks/use-instant-request-time-left";

const HourlyRequestCard: React.FC<{
  data: HourlyRequestOffer;
}> = ({ data }) => {
  const { timeLeft, isExpired, formatCountDownTime } =
    useInstantRequestTimeLeft(`instant-hourly-ride-${data.book_id}`, 15 * 60);

  const {
    id,
    book_id,
    pickup_address,
    dropoff_address,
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
    estimated_time,
    distance_unit,
    created_at,
    request_type,
    is_instant,
    duration_hours,
    distance,
  } = data;

  const query = new URLSearchParams({
    pickup: pickup_address,
    dropoff: dropoff_address,
    dropoff_date: dropoff_date ?? "",
    dropoff_time: dropoff_time ?? "",
    distance: distance ?? "",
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
    duration: duration_hours,
  }).toString();

  return (
    <div className="text-Grey-900 col-start gap-6 rounded-lg bg-white p-4 shadow-md">
      <div className="flex w-full items-start justify-between">
        <div className="col-start">
          <span className="text-sm font-semibold sm:text-base">
            {formattedShortDate(pickup_date)} &bull;{" "}
            <span className="font-medium">{pickup_time}</span>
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
              {dropoff_address}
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

export default HourlyRequestCard;
