"use client";
import DownIcon from "@/components/icons/down-icon";
import StartChat from "@/components/main/carriers/rides/actions/start-chat";
import GetUserName from "@/components/main/header/get-user-name";
import { Badge } from "@/components/ui/badge";
import BaseButton from "@/components/ui/buttons/base-button";
import Pagination from "@/components/ui/pagination/pagination";
import RenderCallDialog from "@/components/ui/widgets/render-call-dialog";
import { formatDateWithoutTime } from "@/helpers/date";
import {
  getDriverInfo,
  getDropoffDateCount,
  getDropoffText,
  getLuggageCount,
  getPassengerCount,
  getPickupText,
  isDeliveryRequest,
} from "@/helpers/ride";
import { StatusColorsMap } from "@/helpers/status";
import { formatLabel, getFirstName } from "@/helpers/string";
import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import { cn } from "@/lib/utils";
import { requestTypeMap } from "@/mocks/constants";
import { Briefcase, Calendar, Clock4, Users } from "lucide-react";

export default function PaginatedOrderClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<TripRequest>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="w-full space-y-6">
      {paginatedData.data.map((order) => {
        const pickupText = getPickupText(order);
        const dropoffText = getDropoffText(order);
        const passengers = getPassengerCount(order);
        const luggage = getLuggageCount(order);
        const dropoff_date = getDropoffDateCount(order);
        const driver = getDriverInfo(order.offers[0]);
        const offer = order.offers[0];

        return (
          <div
            key={order.id}
            className="border-Grey-100 rounded-lg border bg-white"
          >
            <div className="border-Grey-100 flex-between rounded-t-lg border-b px-4 py-3">
              <h6 className="text-Grey-900 flex-start gap-2 text-sm font-normal md:text-base">
                <span className="w-[120px] truncate sm:w-fit">
                  {order.book_id}
                </span>{" "}
                {order.status.toLocaleLowerCase() !== "requesting_offers" && (
                  <Badge
                    className={cn(
                      "rounded-lg px-2 py-1 text-xs font-semibold capitalize",
                      StatusColorsMap[
                        order.status.toLowerCase() as keyof typeof StatusColorsMap
                      ],
                    )}
                  >
                    {formatLabel(order.status)}
                  </Badge>
                )}
              </h6>
              {order.status.toLocaleLowerCase() !== "requesting_offers" ? (
                <h3 className="text-Grey-900 text-sm font-semibold md:text-base"></h3>
              ) : (
                <div className="flex items-center gap-1">
                  <Clock4 className="text-Aqua-200 size-3 sm:size-5" />
                  <h3 className="text-Grey-900 text-[10px] font-medium sm:text-xs md:text-sm">
                    {formatLabel(order.status)}
                  </h3>
                </div>
              )}
            </div>
            <div className="text-Grey-700 p-4 text-sm md:p-6 md:text-base">
              <div className="bg-Secondary-900 mb-5 w-fit rounded-full px-3 py-1.5 text-xs font-medium text-white select-none">
                {order.is_instant ? "Instant" : "Scheduled"}{" "}
                {formatLabel(order.request_type)}
              </div>

              <div className="relative w-full">
                <div className="flex-start gap-3">
                  <div className="flex-center size-6 rounded-full bg-[#028b1e] text-xs font-bold text-white">
                    A
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="col-start gap-1">
                      <span className="text-Grey-400 text-sm">Pickup</span>
                      <p className="max-w-[300px] md:max-w-[700px] md:text-base">
                        {pickupText || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
                {dropoff_date && dropoff_date.date ? (
                  <div className="flex-start gap-3">
                    <div className="bg-Aqua-300 relative my-1 h-14 w-0.5">
                      <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-1.5 md:-left-[7px]" />
                    </div>
                    <div className="bg-Aqua-300 relative my-1 h-14 w-0.5">
                      <DownIcon className="text-Aqua-300 absolute -top-2 -left-1.5 rotate-180 md:-left-[7px]" />
                    </div>
                  </div>
                ) : (
                  <div className="bg-Aqua-300 relative my-1 ml-2 h-14 w-0.5">
                    <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-1.5 md:-left-[7px]" />
                  </div>
                )}
                {dropoffText && (
                  <div className="flex-start gap-3">
                    <div className="col-start gap-2">
                      <div className="flex-center size-6 rounded-full bg-[#bf2424] text-xs font-bold text-white">
                        B
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="col-start gap-1">
                        <span className="text-Grey-400 text-sm">Drop-off</span>
                        <p className="max-w-[300px] md:max-w-[700px] md:text-base">
                          {dropoffText || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {isDeliveryRequest(order) && (
                <div className="col-start my-3 w-full gap-6 px-4">
                  <div>
                    <p className="text-Grey-400 text-xs font-medium sm:text-sm">
                      Package Type
                    </p>
                    <p className="text-xs font-normal sm:text-sm md:text-base">
                      {order.package_type}
                    </p>
                  </div>

                  <div>
                    <p className="text-Grey-400 text-xs font-medium sm:text-sm">
                      Comment
                    </p>
                    <p className="text-xs font-normal sm:text-sm md:text-base">
                      {order.comment ?? ""}
                    </p>
                  </div>
                </div>
              )}

              <div className="text-Grey-900 mt-4 flex flex-col gap-5 text-sm font-medium md:mt-0 md:flex-row md:items-center md:justify-between">
                <div className="flex-start gap-5">
                  {dropoff_date && (
                    <div className="col-start gap-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="text-Grey-400 size-4" />
                        <span>
                          <span className="text-Grey-400 text-xs font-normal">
                            Pick-up date:
                          </span>{" "}
                          {formatDateWithoutTime(
                            dropoff_date?.pickup_date ?? "",
                          )}{" "}
                          {dropoff_date.pickup_time}
                        </span>
                      </div>
                      {dropoff_date.date && (
                        <div className="flex items-center gap-2">
                          <Calendar className="text-Grey-400 size-4" />
                          <span>
                            <span className="text-Grey-400 text-xs font-normal">
                              Drop-off date:
                            </span>{" "}
                            {formatDateWithoutTime(dropoff_date?.date ?? "")}{" "}
                            {dropoff_date.time}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  {["ride", "hourly"].includes(order.request_type) && (
                    <>
                      <div className="flex items-center gap-2">
                        <Users className="text-Grey-400 size-4" />
                        <span>{passengers}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="text-Grey-400 size-4" />
                        <span>{luggage}</span>
                      </div>
                    </>
                  )}
                </div>
                <BaseButton
                  href={
                    order.status.toLocaleLowerCase() === "requesting_offers"
                      ? `/user/offers/${order.id}?request_type=${order.request_type}`
                      : `/user/my-orders/${order.id}?request_type=${order.request_type}`
                  }
                  className="bg-Aqua-200! px-4 py-2 text-sm md:w-fit! md:px-8"
                >
                  {order.status.toLocaleLowerCase() === "requesting_offers"
                    ? `View All Offers (${order.offers_count})`
                    : "View Details"}
                </BaseButton>
              </div>

              {["confirmed", "in_progress", "completed"].includes(
                order.status.toLocaleLowerCase(),
              ) &&
                driver && (
                  <div className="bg-Grey-10 border-Grey-50 mt-5 flex w-full items-center justify-between rounded-lg border p-4">
                    <div className="flex flex-col items-start gap-1.5 sm:flex-row">
                      <GetUserName
                        fullName={driver?.fullname ?? "Passenger"}
                        className="bg-Aqua-300! size-10 text-white"
                      />
                      <span className="col-start">
                        <span className="text-Grey-400 text-xs font-medium">
                          Driver&apos;s Name
                        </span>
                        <span className="text-sm font-medium">
                          {driver?.fullname
                            ? getFirstName(driver.fullname)
                            : getFirstName(driver?.email)}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4">
                      <RenderCallDialog phoneNumber={driver.phone ?? ""} />
                      <StartChat
                        offer_id={offer.id}
                        request_id={Number(order.id)}
                        request_type={requestTypeMap[order.request_type]}
                        type="passenger"
                      />
                    </div>
                  </div>
                )}
            </div>
          </div>
        );
      })}

      <Pagination {...pagination} />
    </div>
  );
}
