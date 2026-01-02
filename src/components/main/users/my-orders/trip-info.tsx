import Image from "next/image";
import User from "/public/svgs/user.svg";
import BriefCase from "/public/svgs/briefcase.svg";
import Chat from "/public/svgs/chat.svg";
import KidSeat from "/public/svgs/kid-seat.svg";
import { Calendar, IdCard, Luggage, PlaneLanding, Users } from "lucide-react";
import GuageIcon from "../../icons/guage-icon";
import DistanceIcon from "../../icons/distance-icon";
import { format } from "date-fns";
import DownIcon from "@/components/icons/down-icon";
import {
  multiplyEstimatedTimeByTwo,
  multiplyDistanceByTwo,
} from "@/helpers/string";

type TripInfoProps = {
  data: TripPageOffer;
};

export default function TripInfo({ data }: TripInfoProps) {
  const {
    pickup,
    dropoff,
    pickup_address,
    dropoff_address,
    pickup_date,
    pickup_time,
    date,
    time,
    vehicle_category_name,
    vehicle_category_details,
    flight_number,
    name_to_hold,
    comment,
    distance,
    distance_unit,
    estimated_time,
    kids,
    adults,
    luggage,
    dropoff_date,
    dropoff_time,
  } = data;

  return (
    <div className="col-start border-Grey-50 h-fit w-full gap-5 rounded-xl border bg-white shadow-md lg:sticky lg:top-0">
      <div className="border-Grey-50 flex-between w-full border-b px-4 py-2">
        <h2 className="text-Grey-900 text-base font-semibold">Your Booking</h2>
      </div>
      <div className="w-full space-y-4 p-4">
        <div className="relative w-full">
          <div className="flex-start gap-3">
            <div className="flex-center bg-Aqua-300 size-6 rounded-full text-xs font-bold text-white">
              A
            </div>
            <div className="flex items-center gap-3">
              <div className="col-start gap-1">
                <span className="text-Grey-400 text-sm">Pickup</span>
                <p className="max-w-[300px] md:text-base">
                  {(pickup ?? pickup_address) || "-"}
                </p>
              </div>
            </div>
          </div>
          {dropoff_date && dropoff_date.length > 0 ? (
            <div className="flex-start gap-3">
              <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
                <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
              </div>
              <div className="bg-Aqua-300 relative my-1 ml-2 h-20 w-0.5">
                <DownIcon className="text-Aqua-300 absolute -top-2 -left-[7px] rotate-180" />
              </div>
            </div>
          ) : (
            <div className="bg-Aqua-300 relative my-1 h-20 w-0.5">
              <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
            </div>
          )}
          {(dropoff ?? dropoff_address) && (
            <div className="flex-start gap-3">
              <div className="flex-center bg-Primary-300 size-6 rounded-full text-xs font-bold text-white">
                B
              </div>
              <div className="flex items-center gap-3">
                <div className="col-start gap-1">
                  <span className="text-Grey-400 text-sm">Drop-off</span>
                  <p className="max-w-[300px] md:text-base">
                    {(dropoff ?? dropoff_address) || "-"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex-start bg-Grey-10 w-full gap-3 rounded-lg p-3">
          {/* <Image
              src={vehicleDetails.image}
              alt={vehicleDetails.name}
              width={80}
              height={50}
              objectFit="contain"
            /> */}
          <div className="flex-between text-Grey-900 w-full gap-1 text-sm">
            <p className="font-medium">{vehicle_category_name}</p>
            <div className="flex items-center gap-1">
              <Image src={User} alt="passengers" />
              <span>x {vehicle_category_details.no_of_passengers}</span>
              <Image src={BriefCase} alt="icon" />
              <span>x {vehicle_category_details.no_of_bags}</span>
            </div>
          </div>
        </div>

        <div className="col-start text-Grey-900 w-full gap-2 text-sm font-medium">
          <div className="flex-start gap-3">
            <Calendar className="text-Grey-400 size-5" />
            <p>
              {(pickup_date ?? date)
                ? format(new Date(pickup_date ?? date), "dd MMM yyyy")
                : "N/A"}{" "}
              {pickup_time ?? time}
            </p>
          </div>
          {dropoff_date && (
            <div className="flex-start gap-3">
              <Calendar className="text-Grey-400 size-5" />
              <p>
                <span className="text-Grey-400 text-xs font-normal">
                  Return
                </span>{" "}
                {format(new Date(dropoff_date ?? date), "dd MMM yyyy")}{" "}
                {dropoff_time ?? time}
              </p>
            </div>
          )}
          <div className="flex-start gap-3">
            <GuageIcon />
            <p>
              Estimated arrival{" "}
              {dropoff_date && dropoff_date.length > 0
                ? multiplyEstimatedTimeByTwo(estimated_time ?? "-")
                : estimated_time}
            </p>
          </div>
          <div className="flex-start gap-3">
            <DistanceIcon />
            <p>
              Distance:{" "}
              {dropoff_date && dropoff_date.length > 0
                ? multiplyDistanceByTwo(distance, distance_unit)
                : `${distance} ${distance_unit}`}
            </p>
          </div>
          <div className="flex-start gap-3">
            <Users className="text-Grey-400 size-5" />

            <p>Adult {adults}</p>
          </div>
          <div className="flex-start gap-3">
            <Image src={KidSeat} alt="kid-seat icon" />

            <p>Kids {kids}</p>
          </div>
          <div className="flex-start gap-3">
            <Luggage className="text-Grey-400 size-5" />

            <p>Luggage {luggage}</p>
          </div>
          {flight_number && flight_number.length > 0 && (
            <div className="flex-start gap-3">
              <PlaneLanding className="text-Grey-400 size-5" />

              <p>{flight_number ?? "-"}</p>
            </div>
          )}
          {name_to_hold && name_to_hold.length > 0 && (
            <div className="flex-start gap-3">
              <IdCard className="text-Grey-400 size-5" />

              <p>{name_to_hold ?? "-"}</p>
            </div>
          )}

          {comment && comment.length > 0 && (
            <div className="flex-start gap-3">
              <Image className="size-5" src={Chat} alt="chat seat" />

              <p>{comment || "-"}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
