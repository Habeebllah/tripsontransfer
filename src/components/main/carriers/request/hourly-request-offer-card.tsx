import { formattedShortDate } from "@/helpers/date";
import DownIcon from "@/components/icons/down-icon";
import { Clock4, User } from "lucide-react";
import ViewHourlyRequestDetailAction from "./actions/view-hourly-request-detail-action";
import { multiplyEstimatedTimeByTwo } from "@/helpers/string";

export default function HourlyRequestOfferCard({
  offer,
}: {
  offer: HourlyOfferDetail;
}) {
  const { hourly_request, carrier_vehicle_name } = offer;

  const {
    book_id,
    pickup_address,
    dropoff_address,
    pickup_date,
    pickup_time,
    dropoff_time,
    estimated_time,
    adults,
    kids,
    dropoff_date,
  } = hourly_request;

  return (
    <div className="text-Grey-900 col-start gap-6 rounded-lg bg-white p-4 shadow-md">
      <div className="col-start">
        <div className="flex flex-wrap gap-2">
          <span className="text-sm font-semibold">
            {formattedShortDate(pickup_date)} &bull; {pickup_time}
          </span>
          {dropoff_date && dropoff_time && (
            <span className="text-sm font-semibold">
              <span className="text-Grey-400 text-xs font-normal">Return</span>{" "}
              {formattedShortDate(dropoff_date)} &bull; {dropoff_time}
            </span>
          )}
        </div>
        <span className="text-Grey-500 text-xs font-normal">{book_id}</span>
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
          {carrier_vehicle_name}
        </span>
        <span className="flex items-center gap-1 text-sm font-semibold">
          <User className="size-3 sm:size-4" /> {adults + kids}
        </span>
      </div>

      <ViewHourlyRequestDetailAction data={offer} />
    </div>
  );
}
