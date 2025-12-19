import Image from "next/image";
import User from "/public/svgs/user.svg";
import BriefCase from "/public/svgs/briefcase.svg";
import Chat from "/public/svgs/chat.svg";
import KidSeat from "/public/svgs/kid-seat.svg";
import {
  Calendar,
  IdCard,
  Luggage,
  MoveDown,
  PlaneLanding,
  Users,
} from "lucide-react";
import GuageIcon from "../../icons/guage-icon";
import DistanceIcon from "../../icons/distance-icon";
import { format } from "date-fns";
import { convertEstimatedTimeLine } from "@/helpers/date";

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
  } = data;

  return (
    <div className="col-start border-Grey-50 h-fit w-full gap-5 rounded-xl border bg-white shadow-md lg:sticky lg:top-0">
      <div className="border-Grey-50 flex-between w-full border-b px-4 py-2">
        <h2 className="text-Grey-900 text-base font-semibold">Your Booking</h2>
      </div>
      <div className="w-full space-y-4 p-4">
        <div className="relative w-full">
          <div className="flex-start gap-3">
            <div className="bg-Grey-900 size-4 rounded-full" />
            <div className="flex items-center gap-3">
              <div className="col-start gap-1">
                <span className="text-Grey-400 text-sm">Pickup</span>
                <p className="max-w-[300px] md:text-base">
                  {(pickup ?? pickup_address) || "-"}
                </p>
              </div>
            </div>
          </div>
          <MoveDown className="absolute top-[35%] -left-2 size-8" />
          {(dropoff ?? dropoff_address) && (
            <div className="flex-start mt-5 gap-3">
              <div className="col-start gap-2">
                <div className="bg-Primary-900 size-4 rounded-full" />
              </div>
              <div className="flex items-center gap-3">
                <div className="col-start gap-1">
                  <span className="text-Grey-400 text-sm">Drop-off</span>
                  <p className="md:text-base">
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
          <div className="flex-start gap-3">
            <GuageIcon />
            <p>
              Estimated arrival{" "}
              {convertEstimatedTimeLine(estimated_time) ?? "-"}
            </p>
          </div>
          <div className="flex-start gap-3">
            <DistanceIcon />
            <p>
              Distance: {distance} {distance_unit}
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
          {flight_number.length > 0 && (
            <div className="flex-start gap-3">
              <PlaneLanding className="text-Grey-400 size-5" />

              <p>{flight_number ?? "-"}</p>
            </div>
          )}
          {name_to_hold.length > 0 && (
            <div className="flex-start gap-3">
              <IdCard className="text-Grey-400 size-5" />

              <p>{name_to_hold ?? "-"}</p>
            </div>
          )}

          {comment.length > 0 && (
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
