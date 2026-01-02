"use client";

import BaseButton from "@/components/ui/buttons/base-button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Clock4, Luggage, Map, PlaneLanding, Users, X } from "lucide-react";
import CancelOfferAction from "./cancel-offer-action";
import DownIcon from "@/components/icons/down-icon";
import Image from "next/image";
import KidSeat from "/public/svgs/kid-seat.svg";
import Chat from "/public/svgs/chat.svg";
import { formattedShortDate, formatTime } from "@/helpers/date";
import useTimeLeft, {
  parseOfferValidityToSeconds,
} from "@/hooks/use-time-left";
import { getCurrencySymbol } from "@/lib/currency";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { StatusColorsMap } from "@/helpers/status";
import {
  formatLabel,
  multiplyDistanceByTwo,
  multiplyEstimatedTimeByTwo,
} from "@/helpers/string";

export default function ViewRequestDetailAction({
  data,
}: {
  data: RideOfferDetail;
}) {
  const {
    ride_offer_request,
    carrier_vehicle_name,
    carrier_vehicle_email,
    carrier_vehicle_phone,
    offer_price,
    offer_validity,
    created_at,
    status,
  } = data;

  const { timeLeft, formatCountDownTime } = useTimeLeft(
    parseOfferValidityToSeconds(offer_validity),
  );

  const {
    book_id,
    pickup,
    dropoff,
    pickup_date,
    pickup_time,
    dropoff_time,
    distance,
    estimated_time,
    distance_unit,
    luggage,
    flight_number,
    adults,
    kids,
    comment,
    vehicle_category_name,
    currency,
    id,
    dropoff_date,
  } = ride_offer_request;

  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <BaseButton className="bg-Grey-900! hover:bg-Grey-90!">
          View Details
        </BaseButton>
      </DrawerTrigger>
      <DrawerContent
        aria-describedby={undefined}
        className="max-h-screen min-w-[300px] overflow-x-hidden overflow-y-auto p-0 md:min-w-[668px]"
      >
        <DrawerHeader className="border-Grey-50 w-full border-b px-4">
          <DrawerTitle className="text-Grey-900 flex items-center justify-between text-start text-xl font-semibold md:text-2xl">
            <span>
              {book_id}{" "}
              <span className="text-Grey-400 block text-sm font-semibold">
                {formatTime(created_at)}
              </span>
            </span>
            <DrawerClose>
              <X />
            </DrawerClose>
          </DrawerTitle>
        </DrawerHeader>
        <div className="col-start h-[90vh] gap-5 overflow-y-auto px-4 py-5">
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-semibold">
              {formattedShortDate(pickup_date)} &bull; {pickup_time}
            </span>
            {dropoff_date && dropoff_time && (
              <span className="text-sm font-semibold">
                <span className="text-Grey-400 text-xs font-normal">
                  Return
                </span>{" "}
                {formattedShortDate(dropoff_date)} &bull; {dropoff_time}
              </span>
            )}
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
                <p className="text-Grey-400 text-sm font-medium">Pickup</p>
                <p className="text-sm font-normal md:text-base">{pickup}</p>
              </div>
              <div className="text-Aqua-300 flex items-center gap-2 text-xs font-semibold sm:gap-4 sm:text-sm">
                <span className="flex-start gap-1">
                  <Map className="size-4" />{" "}
                  {dropoff_date && dropoff_date.length > 0
                    ? multiplyDistanceByTwo(distance, distance_unit ?? "km")
                    : `${distance} ${distance_unit}`}
                </span>
                <span className="flex-start gap-1">
                  <Clock4 className="size-4" />{" "}
                  {dropoff_date && dropoff_date.length > 0
                    ? multiplyEstimatedTimeByTwo(estimated_time ?? "-")
                    : estimated_time}{" "}
                </span>
              </div>
              <div>
                <p className="text-Grey-400 text-sm font-medium">Drop-off</p>
                <p className="text-sm font-normal md:text-base">{dropoff}</p>
              </div>
            </div>
          </div>
          <div className="col-start gap-2">
            <h4 className="text-Grey-900 text-sm font-medium">
              Transport types
            </h4>
            <span className="bg-Aqua-0 border-Aqua-25 rounded-full border px-4 py-2 text-xs font-semibold">
              {vehicle_category_name}
            </span>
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

            <p>Luggage {luggage ?? "-"}</p>
          </div>
          {flight_number.length > 0 && (
            <div className="flex-start gap-3">
              <PlaneLanding className="text-Grey-400 size-5" />

              <p>{flight_number ?? "-"}</p>
            </div>
          )}
          {comment.length > 0 && (
            <div className="flex-start gap-3">
              <Image className="size-5" src={Chat} alt="chat seat" />

              <p>{comment ?? "-"}</p>
            </div>
          )}

          {/* New UI element */}
          {status === "pending" && (
            <div className="bg-Aqua-0 border-Aqua-25 w-full rounded-lg border p-3">
              <p className="text-Aqua-300 text-sm font-semibold">
                Expires in {formatCountDownTime(timeLeft)}
              </p>
            </div>
          )}

          {status !== "pending" && (
            <div className="col-start gap-2">
              <h3 className="text-sm font-medium">Offer Status</h3>
              <Badge
                className={cn(
                  "rounded-lg px-2 py-1 text-xs font-semibold capitalize",
                  StatusColorsMap[
                    status.toLowerCase() as keyof typeof StatusColorsMap
                  ],
                )}
              >
                {formatLabel(status)}
              </Badge>
            </div>
          )}

          <div className="border-Grey-100 w-full rounded-lg border p-4">
            <div className="flex items-center gap-4">
              <div className="col-start gap-3">
                <h5 className="text-Grey-900 text-lg font-semibold">
                  {carrier_vehicle_name}
                </h5>
                <div className="flex-start flex-wrap gap-2">
                  <p className="text-Grey-600 text-sm font-medium">
                    {carrier_vehicle_email}
                  </p>
                  <span className="bg-Green-300 size-2 rounded-full" />
                  <span className="bg-Grey-50 text-Grey-600 rounded px-3 py-1.5 text-xs font-medium">
                    {carrier_vehicle_phone}
                  </span>
                </div>
                <div className="flex-start gap-3">
                  <p className="text-sm font-semibold md:text-base">
                    {vehicle_category_name}
                  </p>
                  <div className="flex-start gap-1">
                    <Users className="size-4" />
                    <p className="text-sm font-medium">X {adults + kids}</p>
                  </div>
                  <div className="flex-start gap-1">
                    <Luggage className="size-4" />
                    <p className="text-sm font-semibold md:text-base">
                      X {luggage}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-Grey-100 flex-between w-full border-t px-6 py-4">
          <div className="col-start gap-1">
            <h6 className="text-Grey-600 text-xs font-medium">Offered price</h6>
            <h3 className="text-2xl font-bold md:text-4xl">
              {getCurrencySymbol(currency as CurrencyCode)}
              {offer_price}
            </h3>
          </div>
          {status !== "withdrawn" && (
            <CancelOfferAction request_type={"ride"} id={String(id)} />
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
