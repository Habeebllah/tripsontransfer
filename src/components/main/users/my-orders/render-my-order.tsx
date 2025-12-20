import { Badge } from "@/components/ui/badge";
import BaseButton from "@/components/ui/buttons/base-button";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { Calendar, Clock4, User, Users, Phone, Briefcase } from "lucide-react";
import FilterActions from "./actions/filter-actions";
import { formatDate } from "@/helpers/date";
import { getAllTripRequestsApi } from "@/services/apis/ride.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { formatLabel, getFirstName } from "@/helpers/string";
import {
  getDriverInfo,
  getDropoffText,
  getLuggageCount,
  getPassengerCount,
  getPickupText,
  isDeliveryRequest,
} from "@/helpers/ride";
import DownIcon from "@/components/icons/down-icon";

export default async function RenderMyOrder({
  status = "all",
}: {
  status: "all" | "active" | "history";
}) {
  const rsp = await getAllTripRequestsApi();

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const orders = rsp.body.results;

  const filteredOrders = orders.filter((order) => {
    if (status === "all") {
      return true;
    }
    if (status === "active") {
      return ["pending", "requesting_offers"].includes(
        order.status.toLowerCase(),
      );
    }
    if (status === "history") {
      return ["cancelled", "completed"].includes(order.status.toLowerCase());
    }
    return true;
  });

  return (
    <div className="col-start w-full gap-5">
      <FilterActions activeStatus={status} />

      <div className="w-full space-y-6">
        {filteredOrders.length === 0 ? (
          <div className="w-full rounded-lg bg-white">
            <EmptyUI />
          </div>
        ) : (
          filteredOrders.map((order) => {
            const pickupText = getPickupText(order);
            const dropoffText = getDropoffText(order);
            const passengers = getPassengerCount(order);
            const luggage = getLuggageCount(order);
            const driver = getDriverInfo(order.offers[0]);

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
                    {order.status.toLocaleLowerCase() !==
                      "requesting_offers" && (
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
                      <h3 className="text-Grey-900 text-xs font-medium md:text-sm">
                        {formatLabel(order.status)}
                      </h3>
                    </div>
                  )}
                </div>
                <div className="text-Grey-700 p-4 text-sm md:p-6 md:text-base">
                  <div className="bg-Secondary-900 mb-5 w-fit rounded-full px-3 py-1.5 text-xs font-medium text-white select-none">
                    {order.is_instant ? "Instant" : "Scheduled"}{" "}
                    {formatLabel(order.request_type)} Trip
                  </div>

                  <div className="relative w-full">
                    <div className="flex-start gap-3">
                      <div className="flex-center bg-Aqua-300 size-6 rounded-full text-xs font-bold text-white">
                        A
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="col-start gap-1">
                          <span className="text-Grey-400 text-sm">Pickup</span>
                          <p className="max-w-[300px] md:text-base">
                            {pickupText || "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-Aqua-300 relative ml-2 h-10 w-0.5">
                      <DownIcon className="text-Aqua-300 absolute -bottom-2 -left-[7px]" />
                    </div>
                    {dropoffText && (
                      <div className="flex-start mt-5 gap-3">
                        <div className="col-start gap-2">
                          <div className="flex-center bg-Primary-300 size-6 rounded-full text-xs font-bold text-white">
                            B
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="col-start gap-1">
                            <span className="text-Grey-400 text-sm">
                              Drop-off
                            </span>
                            <p className="md:text-base">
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
                      <div className="flex items-center gap-2">
                        <Calendar className="text-Grey-400 size-4" />
                        <span>{formatDate(order.created_at)}</span>
                      </div>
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

                  {["confirmed", "in-progress", "completed"].includes(
                    order.status.toLocaleLowerCase(),
                  ) && (
                    <div className="bg-Grey-10 border-Grey-50 col-start mt-6 w-full gap-2 rounded-lg border p-4">
                      <h4 className="text-Grey-95 text-xs font-medium">
                        Driver Information
                      </h4>
                      <div className="flex flex-wrap gap-4">
                        <div className="flex-start gap-1.5">
                          <User className="text-Grey-400 size-4" />
                          <span className="text-Grey-900 text-sm font-normal">
                            {driver?.fullname
                              ? getFirstName(driver.fullname)
                              : (driver?.email ?? "-")}
                          </span>
                        </div>
                        <div className="flex-start gap-1.5">
                          <Phone className="text-Grey-400 size-4" />
                          <span className="text-Grey-900 text-sm font-normal">
                            {driver?.phone ?? "-"}
                          </span>
                        </div>
                        {/* <div className="flex-start gap-1.5">
                          <Car className="text-Grey-400 size-4" />
                          <span className="text-Grey-900 text-sm font-normal">
                            {driver?.carrier_vehicle_name}
                          </span>
                        </div> */}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
