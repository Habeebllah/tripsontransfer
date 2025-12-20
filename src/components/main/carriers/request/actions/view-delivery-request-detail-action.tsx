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
import { Clock4, Map, X } from "lucide-react";
import CancelOfferAction from "./cancel-offer-action";
import DownIcon from "@/components/icons/down-icon";
import {
  convertEstimatedTimeLine,
  formattedShortDate,
  formatTime,
} from "@/helpers/date";
import useTimeLeft, {
  parseOfferValidityToSeconds,
} from "@/hooks/use-time-left";
import { getCurrencySymbol } from "@/lib/currency";
import { formatLabel } from "@/helpers/string";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function ViewDeliveryRequestDetailAction({
  data,
}: {
  data: DeliveryOfferDetail;
}) {
  const {
    delivery_request,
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
    pickup_address,
    dropoff_address,
    date,
    time,
    estimated_time,
    distance,
    distance_unit,
    package_type,
    comment,
    currency,
    request_type,
    id,
  } = delivery_request;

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
          <span className="text-sm font-semibold">
            {formattedShortDate(date)} &bull; {time}
          </span>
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
                <p className="text-Grey-400 text-sm font-medium">Pickup</p>
                <p className="text-sm font-normal md:text-base">
                  {pickup_address}
                </p>
              </div>
              <div className="text-Aqua-300 flex items-center gap-2 text-xs font-semibold sm:gap-4 sm:text-sm">
                <span className="flex-start gap-1">
                  <Map className="size-4" /> {distance}
                  {distance_unit}
                </span>
                <span className="flex-start gap-1">
                  <Clock4 className="size-4" />{" "}
                  {convertEstimatedTimeLine(estimated_time ?? "")}
                </span>
              </div>
              <div>
                <p className="text-Grey-400 text-sm font-medium">Drop-off</p>
                <p className="text-sm font-normal md:text-base">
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
            <p className="text-Grey-400 text-xs font-medium sm:text-sm">
              Comment
            </p>
            <p className="text-xs font-normal sm:text-sm md:text-base">
              {comment}
            </p>
          </div>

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
                <div className="flex-start gap-2">
                  <p className="text-Grey-600 text-sm font-medium">
                    {carrier_vehicle_email}
                  </p>
                  <span className="bg-Green-300 size-2 rounded-full" />
                  <span className="bg-Grey-50 text-Grey-600 rounded px-3 py-1.5 text-xs font-medium">
                    {carrier_vehicle_phone}
                  </span>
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
            <CancelOfferAction request_type={request_type} id={String(id)} />
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
