"use client";

import { useBooking } from "@/context/booking-context";
import Image from "next/image";
import { format } from "date-fns";
import { Calendar, Luggage, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import GuageIcon from "../../icons/guage-icon";
import DistanceIcon from "../../icons/distance-icon";
import DistanceFormatUI from "./distance-format-ui";
import DownIcon from "@/components/icons/down-icon";
import { formatDateWithoutTime } from "@/helpers/date";
import { multiplyEstimatedTimeByTwo } from "@/helpers/string";

type BookingInfoProps = {
  showOtherInfo?: boolean;
};

export default function BookingInfo({
  showOtherInfo = true,
}: BookingInfoProps) {
  const { back } = useRouter();
  const {
    from,
    to,
    vehicleCategory,
    distance,
    adults,
    luggage,
    pickupDate,
    pickupTime,
    kids,
    comment,
    duration,
    rideEndsDate,
    rideEndsTime,
  } = useBooking();

  const vehicleDetails = {
    name: vehicleCategory.name ?? "",
    no_of_passengers: vehicleCategory.no_of_passengers ?? 0,
    no_of_bags: vehicleCategory.no_of_bags ?? 0,
    image:
      vehicleCategory.id === -1
        ? "/images/cars/economy.png"
        : `/images/cars/${vehicleCategory.name.toLocaleLowerCase()}.png`,
  };

  const formattedPickupDate = pickupDate
    ? format(new Date(pickupDate), "dd MMM yyyy")
    : "N/A";

  const isReturnRide = !!rideEndsTime && rideEndsDate.length > 0;

  return (
    <div className="col-start border-Grey-50 h-fit w-full gap-5 rounded-xl border bg-white shadow-md lg:sticky lg:top-0">
      <div className="border-Grey-50 flex-between w-full border-b px-4 py-2">
        <h2 className="text-Grey-900 text-base font-semibold">Your Booking</h2>
        <button onClick={() => back()} type="button">
          <Image src="/svgs/edit.svg" alt="edit" width={20} height={20} />
        </button>
      </div>
      <div className="w-full space-y-4 p-4">
        <div className="relative w-full">
          <div className="flex-start gap-3">
            <div className="flex-center size-6 rounded-full bg-[#028b1e] text-xs font-bold text-white">
              A
            </div>
            <div className="flex items-center gap-3">
              <div className="col-start gap-1">
                <span className="text-Grey-400 text-sm">Pickup</span>
                <p className="max-w-75 md:text-base">{from || "-"}</p>
              </div>
            </div>
          </div>
          {rideEndsDate && rideEndsDate.length > 0 ? (
            <div className="flex-start gap-3">
              <div className="bg-Aqua-300 relative my-1 h-14 w-0.5">
                <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-1.75" />
              </div>
              <div className="bg-Aqua-300 relative my-1 ml-2 h-14 w-0.5">
                <DownIcon className="text-Aqua-300 absolute -top-2 -left-1.75 rotate-180" />
              </div>
            </div>
          ) : (
            <div className="bg-Aqua-300 relative my-1 ml-2 h-14 w-0.5">
              <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-1.75" />
            </div>
          )}
          {to && (
            <div className="flex-start gap-3">
              <div className="col-start gap-2">
                <div className="flex-center size-6 rounded-full bg-[#bf2424] text-xs font-bold text-white">
                  B
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="col-start gap-1">
                  <span className="text-Grey-400 text-sm">Drop-off</span>
                  <p className="md:text-base">{to || "-"}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {vehicleCategory && vehicleCategory.id !== -1 && (
          <div className="flex-start bg-Grey-10 w-full gap-3 rounded-lg p-3">
            <Image
              src={vehicleDetails.image}
              alt={vehicleDetails.name}
              width={80}
              height={50}
              objectFit="contain"
            />
            <div className="col-start text-Grey-900 gap-1 text-sm">
              <p className="font-medium">{vehicleDetails.name}</p>
              <div className="flex items-center gap-1">
                <Image
                  src="/svgs/user.svg"
                  alt="passengers"
                  width={16}
                  height={16}
                />
                <span>x {vehicleDetails.no_of_passengers}</span>
                <Image
                  src="/svgs/briefcase.svg"
                  alt="icon"
                  width={16}
                  height={16}
                />
                <span>x {vehicleDetails.no_of_bags}</span>
              </div>
            </div>
          </div>
        )}

        <div className="col-start text-Grey-900 w-full gap-2 text-sm font-medium">
          <div className="flex-start gap-3">
            <Calendar className="text-Grey-400 size-5" />
            <p>
              {formattedPickupDate} {pickupTime}
            </p>
          </div>
          {rideEndsTime && rideEndsDate && rideEndsDate.length > 0 && (
            <div className="flex-start gap-3">
              <Calendar className="text-Grey-400 size-5" />
              <p>
                <span className="text-Grey-400 text-xs font-normal">
                  Return
                </span>
                {formatDateWithoutTime(rideEndsDate)} {rideEndsTime}
              </p>
            </div>
          )}
          <div className="flex-start gap-3">
            <GuageIcon />
            <p>
              Estimated arrival{" "}
              {rideEndsTime && rideEndsDate.length > 0
                ? multiplyEstimatedTimeByTwo(duration ?? "-")
                : duration}
            </p>
          </div>
          <div className="flex-start gap-3">
            <DistanceIcon />
            <p>
              Distance:{" "}
              <DistanceFormatUI
                distance={distance}
                multiplyByTwo={isReturnRide}
              />
            </p>
          </div>
          {showOtherInfo && (
            <>
              <div className="flex-start gap-3">
                <Users className="text-Grey-400 size-5" />

                <p>Adult {adults}</p>
              </div>
              <div className="flex-start gap-3">
                <Image
                  src="/svgs/kid-seat.svg"
                  alt="kid-seat icon"
                  width={24}
                  height={24}
                />

                <p>Kids {kids.infant + kids.convertible + kids.booster}</p>
              </div>
              <div className="flex-start gap-3">
                <Luggage className="text-Grey-400 size-5" />

                <p>Luggage {luggage}</p>
              </div>
            </>
          )}

          <div className="flex-start gap-3">
            <Image
              className="size-5"
              src="/svgs/chat.svg"
              alt="chat seat"
              width={20}
              height={20}
            />

            <p>{comment || "-"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
