"use client";
import DownIcon from "@/components/icons/down-icon";
import { Clock4, Map, User } from "lucide-react";
import React from "react";
import ViewRequestDetailAction from "./actions/view-request-detail-action";
import BaseButton from "@/components/ui/buttons/base-button";
import { useRouter } from "next/navigation";

const RequestCard: React.FC<RequestCardProps> = ({
  date,
  time,
  requestId,
  pickupLocation,
  dropoffLocation,
  distance,
  duration,
  vehicleType,
  passengers,
  isReturnTrip,
  newOffer,
}) => {
  const { push } = useRouter();

  return (
    <div className="text-Grey-900 col-start gap-6 rounded-lg bg-white p-4 shadow-md">
      <div className="col-start">
        <span className="text-sm font-semibold sm:text-base">
          {date} &bull; <span className="font-medium">{time}</span>
        </span>
        <span className="text-Grey-500 text-xs font-normal">{requestId}</span>
      </div>

      <div className="flex-start gap-4">
        <div className="flex flex-col items-center">
          <div className="flex-center bg-Aqua-300 size-6 rounded-full text-xs font-bold text-white">
            A
          </div>
          {isReturnTrip ? (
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
          <div className="flex-center bg-Aqua-300 size-6 rounded-full text-xs font-bold text-white">
            B
          </div>
        </div>
        <div className="col-start flex-1 gap-6">
          <div>
            <p className="text-Grey-400 text-xs font-medium sm:text-sm">
              Pickup
            </p>
            <p className="text-xs font-normal sm:text-sm md:text-base">
              {pickupLocation}
            </p>
          </div>
          <div className="text-Aqua-300 flex items-center gap-4 text-xs font-semibold sm:text-sm">
            <span className="flex-start gap-1">
              <Map className="size-3 sm:size-4" /> {distance}
            </span>
            <span className="flex-start gap-1">
              <Clock4 className="size-3 sm:size-4" /> {duration}
            </span>
          </div>
          <div>
            <p className="text-Grey-400 text-xs font-medium sm:text-sm">
              Drop-off
            </p>
            <p className="text-xs font-normal sm:text-sm md:text-base">
              {dropoffLocation}
            </p>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-between">
        <span className="text-sm font-medium sm:text-base">{vehicleType}</span>
        <span className="flex items-center gap-1 text-sm font-semibold">
          <User className="size-3 sm:size-4" /> x{passengers}
        </span>
      </div>

      {newOffer ? (
        <BaseButton
          onClick={() => push(`/carrier/request/offer/${21720651}`)}
          className="bg-Grey-900! hover:bg-Grey-90!"
        >
          Offer Price
        </BaseButton>
      ) : (
        <ViewRequestDetailAction />
      )}
    </div>
  );
};

export default RequestCard;
