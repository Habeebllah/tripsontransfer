import { convertEstimatedTimeLine, formattedShortDate } from "@/helpers/date";
import DownIcon from "@/components/icons/down-icon";
import { Clock4, Map } from "lucide-react";
import ViewDeliveryRequestDetailAction from "./actions/view-delivery-request-detail-action";

export default function DeliveryRequestOfferCard({
  offer,
}: {
  offer: DeliveryOfferDetail;
}) {
  const { delivery_request } = offer;

  const {
    book_id,
    pickup_address,
    dropoff_address,
    date,
    time,
    estimated_time,
    distance,
    distance_unit,
    package_type,
    comment,
  } = delivery_request;

  return (
    <div className="text-Grey-900 col-start gap-6 rounded-lg bg-white p-4 shadow-md">
      <div className="col-start">
        <span className="text-sm font-semibold sm:text-base">
          {formattedShortDate(date)} &bull;{" "}
          <span className="font-medium">{time}</span>
        </span>
        <span className="text-Grey-500 text-xs font-normal">{book_id}</span>
      </div>

      <div className="flex-start gap-4">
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

      <ViewDeliveryRequestDetailAction data={offer} />
    </div>
  );
}
