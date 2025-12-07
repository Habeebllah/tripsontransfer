import { Badge } from "@/components/ui/badge";
import BaseButton from "@/components/ui/buttons/base-button";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import {
  Calendar,
  Car,
  Clock4,
  MoveDown,
  User,
  Users,
  Phone,
  Briefcase,
} from "lucide-react";
import FilterActions from "./actions/filter-actions";
import { formatDate } from "@/helpers/date";
import { getAllRidesRequestsApi } from "@/services/apis/ride.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { formatLabel } from "@/helpers/string";

export default async function RenderMyOrder({
  status = "all",
}: {
  status: "all" | "active" | "history";
}) {
  const rsp = await getAllRidesRequestsApi();
  console.log("🚀 ~ RenderMyOrder ~ rsp:", rsp);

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
          filteredOrders.map((order) => (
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
                      {order.status}
                    </Badge>
                  )}
                </h6>
                {order.status.toLocaleLowerCase() !== "requesting_offers" ? (
                  <h3 className="text-Grey-900 text-sm font-semibold md:text-base">
                    {!order.recommended_price
                      ? ""
                      : `$ ${order.recommended_price}`}
                  </h3>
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
                <div className="relative w-full">
                  <div className="flex-start gap-3">
                    <div className="bg-Grey-900 size-4 rounded-full" />
                    <div className="flex items-center gap-3">
                      <div className="col-start gap-1">
                        <span className="text-Grey-400 text-sm">Pickup</span>
                        <p className="max-w-[300px] md:text-base">
                          {order.pickup || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                  <MoveDown className="absolute top-[35%] -left-2 size-8" />
                  {order.dropoff && (
                    <div className="flex-start mt-5 gap-3">
                      <div className="col-start gap-2">
                        <div className="bg-Primary-900 size-4 rounded-full" />
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="col-start gap-1">
                          <span className="text-Grey-400 text-sm">
                            Drop-off
                          </span>
                          <p className="md:text-base">
                            {order.dropoff || "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="text-Grey-900 mt-4 flex flex-col gap-5 text-sm font-medium md:mt-0 md:flex-row md:items-center md:justify-between">
                  <div className="flex-start gap-5">
                    <div className="flex items-center gap-2">
                      <Calendar className="text-Grey-400 size-4" />
                      <span>{formatDate(order.pickup_date)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="text-Grey-400 size-4" />
                      <span>{order.adults + order.kids}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="text-Grey-400 size-4" />
                      <span>{order.luggage}</span>
                    </div>
                  </div>
                  <BaseButton
                    href={
                      order.status.toLocaleLowerCase() === "requesting_offers"
                        ? "/user/offers"
                        : `/user/my-orders/${order.id}`
                    }
                    className="bg-Aqua-200! px-4 py-2 text-sm md:w-fit! md:px-8"
                  >
                    {order.status.toLocaleLowerCase() === "requesting_offers"
                      ? `View All Offers`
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
                          John Martinez
                        </span>
                      </div>
                      <div className="flex-start gap-1.5">
                        <Phone className="text-Grey-400 size-4" />
                        <span className="text-Grey-900 text-sm font-normal">
                          +1 (555) 123-4567
                        </span>
                      </div>
                      <div className="flex-start gap-1.5">
                        <Car className="text-Grey-400 size-4" />
                        <span className="text-Grey-900 text-sm font-normal">
                          {order.vehicle_category_name}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
