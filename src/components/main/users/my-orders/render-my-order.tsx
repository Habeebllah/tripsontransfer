"use client";

import { Badge } from "@/components/ui/badge";
import BaseButton from "@/components/ui/buttons/base-button";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { orders } from "@/mocks/offers";
import {
  Calendar,
  Car,
  Clock4,
  MoveDown,
  User,
  Users,
  Phone,
} from "lucide-react";
import { useState } from "react";

export default function RenderMyOrder() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="col-start w-full gap-5">
      <div className="flex-between my-6 w-full">
        <div className="flex space-x-2">
          {["all", "active", "history"].map((action, idx) => (
            <button
              key={idx}
              className={cn(
                "rounded-xl px-5 py-2 font-normal capitalize md:px-12",
                activeTab === action
                  ? "bg-Secondary-800 text-white"
                  : "border-Grey-50 text-Grey-600 border bg-white",
              )}
              onClick={() => setActiveTab(action)}
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border-Grey-100 rounded-lg border bg-white"
          >
            <div className="border-Grey-100 flex-between rounded-t-lg border-b px-4 py-3">
              <h6 className="text-Grey-900 flex-start gap-2 text-sm font-normal md:text-base">
                <span className="w-[120px] truncate sm:w-fit">{order.id}</span>{" "}
                {order.status.toLocaleLowerCase() !== "requesting offers" && (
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
              {order.status.toLocaleLowerCase() !== "requesting offers" ? (
                <h3 className="text-Grey-900 text-sm font-semibold md:text-base">
                  {order.status.toLocaleLowerCase() === "cancelled" ? "" : "$"}
                  {order.price?.toFixed(2)}
                </h3>
              ) : (
                <div className="flex items-center gap-1">
                  <Clock4 className="text-Aqua-200 size-3 sm:size-5" />
                  <h3 className="text-Grey-900 text-xs font-medium md:text-sm">
                    {order.status}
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
                        {order.from || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
                <MoveDown className="absolute top-[35%] -left-2 size-8" />
                {order.to && (
                  <div className="flex-start mt-5 gap-3">
                    <div className="col-start gap-2">
                      <div className="bg-Primary-900 size-4 rounded-full" />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="col-start gap-1">
                        <span className="text-Grey-400 text-sm">Drop-off</span>
                        <p className="md:text-base">{order.to || "N/A"}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="text-Grey-900 mt-4 flex flex-col gap-5 text-sm font-medium md:mt-0 md:flex-row md:items-center md:justify-between">
                <div className="flex-start gap-5">
                  <div className="flex items-center gap-2">
                    <Calendar className="text-Grey-400 size-4" />
                    <span>{order.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="text-Grey-400 size-4" />
                    <span>{order.passengers}</span>
                  </div>
                </div>
                <BaseButton
                  href={
                    order.status.toLocaleLowerCase() === "requesting offers"
                      ? "/user/offers"
                      : `/user/my-orders/${order.id}?authenticated=true`
                  }
                  className="bg-Aqua-200! px-4 py-2 text-sm md:w-fit! md:px-8"
                >
                  {order.status.toLocaleLowerCase() === "requesting offers"
                    ? `View All Offers (${order.offers})`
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
                        SUV
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
