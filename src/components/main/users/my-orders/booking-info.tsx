"use client";

import { useBooking } from "@/context/booking-context";
import Image from "next/image";
import User from "/public/svgs/user.svg";
import BriefCase from "/public/svgs/briefcase.svg";
import { format } from "date-fns";
import Chat from "/public/svgs/chat.svg";
import Edit from "/public/svgs/edit.svg";
import { useRideDuration } from "./hooks/use-ride-duration";
import { useDistanceConversion } from "./hooks/use-distance-conversion"; // New import
import { usePriceCalculation } from "./hooks/use-price-calculation"; // Added import
import KidSeat from "/public/svgs/kid-seat.svg";
import { Calendar, Luggage, MoveDown, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import GuageIcon from "../../icons/guage-icon";
import DistanceIcon from "../../icons/distance-icon";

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
    rideEndsDate,
    rideEndsTime,
    kids,
    comment,
  } = useBooking();

  // Updated to use estimatedMinutes and pass distance as string
  const { estimatedArrival, estimatedMinutes } = useRideDuration(
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
    distance, // Use actual distance
  );

  // Use the new distance conversion hook
  const { kilometers, miles, feet, unit, value } =
    useDistanceConversion(distance);

  // Calculate the estimated price
  const estimatedPrice = usePriceCalculation(
    Number(vehicleCategory.max_estimated_price_per_km),
    kilometers,
  );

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

  return (
    <div className="col-start border-Grey-50 h-fit w-full gap-5 rounded-xl border bg-white shadow-md lg:sticky lg:top-0">
      <div className="border-Grey-50 flex-between w-full border-b px-4 py-2">
        <h2 className="text-Grey-900 text-base font-semibold">Your Booking</h2>
        <button onClick={() => back()} type="button">
          <Image src={Edit} alt="edit" />
        </button>
      </div>
      <div className="w-full space-y-4 p-4">
        <div className="relative w-full">
          <div className="flex-start gap-3">
            <div className="bg-Grey-900 size-4 rounded-full" />
            <div className="flex items-center gap-3">
              <div className="col-start gap-1">
                <span className="text-Grey-400 text-sm">Pickup</span>
                <p className="max-w-[300px] md:text-base">{from || "-"}</p>
              </div>
            </div>
          </div>
          <MoveDown className="absolute top-[35%] -left-2 size-8" />
          {to && (
            <div className="flex-start mt-5 gap-3">
              <div className="col-start gap-2">
                <div className="bg-Primary-900 size-4 rounded-full" />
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
                <Image src={User} alt="passengers" />
                <span>x {vehicleDetails.no_of_passengers}</span>
                <Image src={BriefCase} alt="icon" />
                <span>x {vehicleDetails.no_of_bags}</span>
              </div>
            </div>
            <p className="text-Primary-800 ml-auto text-sm font-semibold">
              ${estimatedPrice !== null ? estimatedPrice.toFixed(2) : "N/A"}
            </p>
          </div>
        )}

        <div className="col-start text-Grey-900 w-full gap-2 text-sm font-medium">
          <div className="flex-start gap-3">
            <Calendar className="text-Grey-400 size-5" />
            <p>
              {formattedPickupDate} {pickupTime}
            </p>
          </div>
          <div className="flex-start gap-3">
            <GuageIcon />
            <p>
              Estimated arrival {estimatedArrival}
              {estimatedArrival && estimatedMinutes !== null
                ? ` (${estimatedMinutes} minutes)`
                : ""}
            </p>
          </div>
          <div className="flex-start gap-3">
            <DistanceIcon />
            <p>
              Distance:{" "}
              {/* Conditional rendering for distance based on original unit and value */}
              {unit === "ft" && value !== null
                ? `${feet} ft`
                : kilometers !== null
                  ? `${kilometers.toFixed(2)} km`
                  : "N/A"}
              {miles !== null && unit !== "ft"
                ? ` (${miles.toFixed(2)} miles)`
                : ""}
            </p>
          </div>
          {showOtherInfo && (
            <>
              <div className="flex-start gap-3">
                <Users className="text-Grey-400 size-5" />

                <p>Adult {adults}</p>
              </div>
              <div className="flex-start gap-3">
                <Image src={KidSeat} alt="kid-seat icon" />

                <p>Kids {kids.infant + kids.convertible + kids.booster}</p>
              </div>
              <div className="flex-start gap-3">
                <Luggage className="text-Grey-400 size-5" />

                <p>Luggage {luggage}</p>
              </div>
            </>
          )}

          <div className="flex-start gap-3">
            <Image className="size-5" src={Chat} alt="chat seat" />

            <p>{comment || "-"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
