"use client";

import { useBooking } from "@/context/booking-context";
import Image from "next/image";
import User from "/public/svgs/user.svg";
import BriefCase from "/public/svgs/briefcase.svg";
import { format } from "date-fns";
import Edit from "/public/svgs/edit.svg";
import { Calendar, Luggage, MoveDown, Users } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BookingInfo() {
  const { back } = useRouter();
  const {
    from,
    to,
    vehicleCategory,
    price,
    adults,
    luggage,
    pickupDate,
    pickupTime,
    rideEndsDate,
    rideEndsTime,
  } = useBooking();

  // Placeholder for vehicle image and details - ideally these would come from context or a lookup
  const vehicleDetails = {
    name: vehicleCategory || "Economy",
    passengers: 3, // Example, should be dynamic
    luggageCapacity: 3, // Example, should be dynamic
    image: "/images/cars/car1.png", // Example, should be dynamic
  };

  const formattedPickupDate = pickupDate
    ? format(new Date(pickupDate), "dd MMM yyyy")
    : "N/A";

  const formattedRideEndsDate = rideEndsDate
    ? format(new Date(rideEndsDate), "dd MMM yyyy")
    : "N/A";

  return (
    <div className="col-start border-Grey-50 w-full gap-5 rounded-xl border bg-white shadow-md">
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
                <p className="max-w-[300px] md:text-base">{from || "N/A"}</p>
              </div>
            </div>
          </div>
          <MoveDown className="size-8 absolute top-[35%] -left-2" />
          {to && (
            <div className="flex-start gap-3 mt-5">
              <div className="col-start gap-2">
                <div className="bg-Primary-900 size-4 rounded-full" />
              </div>
              <div className="flex items-center gap-3">
                <div className="col-start gap-1">
                  <span className="text-Grey-400 text-sm">Drop-off</span>
                  <p className="md:text-base">{to || "N/A"}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {vehicleCategory && (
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
                <span>x {vehicleDetails.passengers}</span>
                <Image src={BriefCase} alt="icon" />
                <span>x {vehicleDetails.luggageCapacity}</span>
              </div>
            </div>
            <p className="text-Primary-800 ml-auto text-sm font-semibold">
              ${price}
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
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="10.0003"
                cy="9.99999"
                r="8.33333"
                stroke="#808897"
                strokeWidth="1.25"
              />
              <path
                d="M11.25 10C11.25 10.6904 10.6904 11.25 10 11.25C9.30964 11.25 8.75 10.6904 8.75 10C8.75 9.30964 9.30964 8.75 10 8.75C10.6904 8.75 11.25 9.30964 11.25 10Z"
                stroke="#808897"
                strokeWidth="1.25"
              />
              <path
                d="M10 8.75V5"
                stroke="#808897"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <p>
              Estimated arrival{" "}
              {rideEndsDate && rideEndsTime && (
                <span>
                  {formattedRideEndsDate} {rideEndsTime}
                </span>
              )}
            </p>
          </div>
          <div className="flex-start gap-3">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.99975 18.3333C4.92483 18.3334 4.8502 18.3007 4.80278 18.2352C3.65393 16.6467 3.33301 16.1948 3.33301 15.3358C3.33301 14.46 4.0792 13.75 4.99967 13.75C5.92015 13.75 6.66634 14.46 6.66634 15.3358C6.66634 16.1948 6.34542 16.6467 5.19657 18.2352C5.14932 18.3005 5.07439 18.3332 4.99975 18.3333ZM4.99975 18.3333H8.33301M14.5823 7.49999H8.96989C8.15791 7.49999 7.49967 8.15823 7.49967 8.97021C7.49967 9.58844 7.88644 10.1406 8.46746 10.3519L14.7308 12.6295C15.8928 13.052 16.6663 14.1564 16.6663 15.3929C16.6663 17.0168 15.3499 18.3333 13.7259 18.3333H11.7521M14.5823 7.49999C14.4891 7.49979 14.3959 7.45815 14.3369 7.37505C12.9008 5.35335 12.4997 4.77825 12.4997 3.68498C12.4997 2.57029 13.4324 1.66666 14.583 1.66666C15.2766 1.66666 15.891 1.995 16.2697 2.49999M14.5823 7.49999C14.676 7.50019 14.7698 7.45854 14.8291 7.37505C15.2816 6.73799 15.6314 6.24458 15.8982 5.83332"
                stroke="#808897"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <p>Distance 35 km / 22 Miles</p>
          </div>
          <div className="flex-start gap-3">
            <Users className="text-Grey-400 size-5" />

            <p>Adult {adults}</p>
          </div>
          <div className="flex-start gap-3">
            <Luggage className="text-Grey-400 size-5" />

            <p>Luggage {luggage}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
