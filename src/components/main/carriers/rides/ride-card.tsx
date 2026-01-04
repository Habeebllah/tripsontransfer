import DownIcon from "@/components/icons/down-icon";
import { Badge } from "@/components/ui/badge";
import BaseButton from "@/components/ui/buttons/base-button";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { Calendar, Clock4, Map } from "lucide-react";
import { formatDate } from "@/helpers/date";
import { getCurrencySymbol } from "@/lib/currency";
import {
  formatLabel,
  getFirstName,
  multiplyDistanceByTwo,
  multiplyEstimatedTimeByTwo,
} from "@/helpers/string";
import StartChat from "./actions/start-chat";
import GetUserName from "../../header/get-user-name";
import RenderCallDialog from "@/components/ui/widgets/render-call-dialog";

const RideCard: React.FC<{ ride: DriverOffer }> = ({ ride }) => {
  const {
    offer_id,
    offer_type,
    offer_price,
    request_book_id,
    passenger_fullname,
    pickup,
    dropoff,
    pickup_address,
    dropoff_address,
    pickup_date,
    date,
    distance,
    distance_unit,
    estimated_time,
    currency,
    label,
    request_status,
    dropoff_date,
    passenger_phone,
  } = ride;
  console.log("🚀 ~ RideCard ~ ride:", ride)

  return (
    <div className="border-Grey-100 w-full rounded-lg border bg-white">
      <div className="border-Grey-100 flex-between w-full rounded-t-lg border-b px-4 py-3">
        <h6 className="text-Grey-900 flex-start gap-2 text-xs font-normal sm:text-sm md:text-base">
          <span className="truncate sm:w-fit">{request_book_id}</span>
          <Badge
            className={cn(
              "rounded-lg px-1 py-1 text-xs font-semibold capitalize sm:px-2",
              StatusColorsMap[
                request_status.toLowerCase() as keyof typeof StatusColorsMap
              ],
            )}
          >
            {formatLabel(request_status)}
          </Badge>
        </h6>
        <h3 className="text-Grey-900 text-sm font-semibold md:text-base">
          {getCurrencySymbol(currency as CurrencyCode)}
          {offer_price}
        </h3>
      </div>
      <div className="px-4 py-2">
        <span className="bg-Secondary-900 truncate rounded-full px-2 py-1.5 text-xs font-medium text-white select-none sm:px-3">
          {label}
        </span>
      </div>
      <div className="flex-start gap-4 px-5 py-5">
        <div className="flex flex-col items-center">
          <div className="flex-center bg-Aqua-300 size-6 rounded-full text-xs font-bold text-white">
            A
          </div>
          {dropoff_date && dropoff_date.length > 0 ? (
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
            <p className="text-Grey-400 text-sm font-medium">Pickup</p>
            <p className="text-sm font-normal md:text-base">
              {pickup ?? pickup_address ?? "-"}
            </p>
          </div>
          <div className="text-Aqua-300 flex items-center gap-4 text-sm font-semibold" />
          <div>
            <p className="text-Grey-400 text-sm font-medium">Drop-off</p>
            <p className="text-sm font-normal md:text-base">
              {dropoff ?? dropoff_address ?? "-"}
            </p>
          </div>
        </div>
      </div>
      <div className="flex-start flex-wrap gap-3 px-5 py-5 text-sm font-medium">
        <div className="flex items-center gap-2">
          <Calendar className="text-Grey-400 size-4" />
          <span>{formatDate(pickup_date ?? date)}</span>
        </div>
        {dropoff_date && (
          <div className="flex-start gap-3">
            <Calendar className="text-Grey-400 size-5" />
            <p>Return {formatDate(dropoff_date ?? date)}</p>
          </div>
        )}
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
      </div>
      <div className="mt-4 w-full px-5">
        <BaseButton
          href={`/carrier/rides/${offer_id}?offer_type=${offer_type}&status=${request_status}`}
          className="bg-Grey-900! hover:bg-Grey-90! block"
        >
          View Details
        </BaseButton>
      </div>
      <div className="w-full px-5 py-4">
        <div className="bg-Grey-10 border-Grey-50 mt-6 flex w-full items-center justify-between rounded-lg border p-4">
          <div className="flex flex-col items-start gap-1.5 sm:flex-row">
            <GetUserName
              fullName={passenger_fullname}
              className="bg-Aqua-300! size-10 text-white"
            />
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
            <RenderCallDialog
              phoneNumber={passenger_phone ?? ""}
              showPhone={true}
            />
            <StartChat
              offer_id={ride.offer_id}
              request_id={ride.request_id}
              request_type={ride.offer_type}
              type="carrier"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideCard;
