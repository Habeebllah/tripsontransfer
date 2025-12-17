import DownIcon from "@/components/icons/down-icon";
import { Badge } from "@/components/ui/badge";
import BaseButton from "@/components/ui/buttons/base-button";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { Calendar, Clock4, Map, Phone, User } from "lucide-react";
import { convertEstimatedTimeLine, formatDate } from "@/helpers/date";
import { getCurrencySymbol } from "@/lib/currency";
import { getFirstName } from "@/helpers/string";
import StartChat from "./actions/start-chat";

const RideCard: React.FC<{ ride: DriverOffer }> = ({ ride }) => {
  console.log("🚀 ~ RideCard ~ ride:", ride);
  const {
    offer_id,
    request_book_id,
    pickup,
    dropoff,
    status,
    created_at,
    offer_price,
    distance,
    distance_unit,
    offer_type,
    estimated_time,
    duration_hours,
    passenger_fullname,
    currency,
  } = ride;

  return (
    <div className="border-Grey-100 w-full rounded-lg border bg-white">
      <div className="border-Grey-100 flex-between w-full rounded-t-lg border-b px-4 py-3">
        <h6 className="text-Grey-900 flex-start gap-2 text-xs font-normal sm:text-sm md:text-base">
          <span className="truncate sm:w-fit">{request_book_id}</span>{" "}
          {status.toLocaleLowerCase() !== "requesting_offers" && (
            <Badge
              className={cn(
                "rounded-lg px-1 py-1 text-xs font-semibold capitalize sm:px-2",
                StatusColorsMap[
                  status.toLowerCase() as keyof typeof StatusColorsMap
                ],
              )}
            >
              {status}
            </Badge>
          )}
        </h6>
        <h3 className="text-Grey-900 text-sm font-semibold md:text-base">
          {getCurrencySymbol(currency as CurrencyCode)}
          {offer_price}
        </h3>
      </div>
      <div className="flex-start gap-4 px-5 py-5">
        <div className="flex flex-col items-center">
          <div className="flex-center bg-Aqua-300 size-6 rounded-full text-xs font-bold text-white">
            A
          </div>
          <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
            <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
          </div>
          <div className="flex-center bg-Primary-300 size-6 rounded-full text-xs font-bold text-white">
            B
          </div>
        </div>
        <div className="col-start flex-1 gap-6">
          <div>
            <p className="text-Grey-400 text-sm font-medium">Pickup</p>
            <p className="text-sm font-normal md:text-base">{pickup}</p>
          </div>
          <div className="text-Aqua-300 flex items-center gap-4 text-sm font-semibold" />
          <div>
            <p className="text-Grey-400 text-sm font-medium">Drop-off</p>
            <p className="text-sm font-normal md:text-base">{dropoff}</p>
          </div>
        </div>
      </div>
      <div className="flex-start flex-wrap gap-3 px-5 py-5 text-sm font-medium">
        {["ride_offer", "delivery"].includes(offer_type) && (
          <>
            <div className="flex items-center gap-2">
              <Calendar className="text-Grey-400 size-4" />
              <span>{formatDate(created_at)}</span>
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
          </>
        )}
        {["hourly_ride"].includes(offer_type) && (
          <div className="text-Aqua-300 flex items-center gap-4 text-xs font-semibold sm:text-sm">
            <span className="flex-start gap-1">
              <Clock4 className="size-3 sm:size-4" /> {duration_hours}
            </span>
          </div>
        )}
      </div>
      <div className="mt-4 w-full px-5">
        <BaseButton
          href={`/carrier/rides/${offer_id}`}
          className="bg-Grey-900! hover:bg-Grey-90! block"
        >
          View Details
        </BaseButton>
      </div>
      <div className="w-full px-5 py-4">
        <div className="bg-Grey-10 border-Grey-50 mt-6 flex w-full items-center justify-between rounded-lg border p-4">
          <div className="flex flex-col items-start gap-1.5 sm:flex-row">
            <User className="text-Grey-400 size-4" />
            <span className="col-start">
              <span className="text-Grey-400 text-xs font-medium">
                Passenger Name
              </span>
              <span className="text-sm font-medium">
                {getFirstName(passenger_fullname)}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-5">
            <button className="flex-center border-Aqua-25 text-Aqua-300 size-10 rounded-full border bg-white">
              <Phone className="size-5" />
            </button>
            <StartChat
              offer_id={ride.offer_id}
              request_id={ride.request_id}
              request_type={ride.offer_type}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideCard;
