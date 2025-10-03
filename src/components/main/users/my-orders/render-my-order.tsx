"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

export const orders = [
  {
    id: 1,
    status: "Requesting offers",
    from: "New York Marriott Marquis, Broadway, New York, NY, USA",
    to: "Union Square Cafe, East 19th Street, New York, NY, USA",
    date: "1 May 2025, 08:00",
    passengers: 2,
    offers: 0,
  },
  {
    id: 2,
    status: "Check Offers",
    from: "New York Marriott Marquis, Broadway, New York, NY, USA",
    to: "Union Square Cafe, East 19th Street, New York, NY, USA",
    date: "1 May 2025, 08:00",
    passengers: 2,
    offers: 2,
  },
];

export default function RenderMyOrder() {
  const [activeTab, setActiveTab] = useState("active"); // 'active' or 'history'
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'grid'

  return (
    <div className="col-start w-full gap-5">
      <div className="flex-between my-6 w-full">
        <div className="flex space-x-2">
          {["active", "history"].map((action, idx) => (
            <button
              key={idx}
              className={cn(
                "rounded-xl px-5 py-2 font-normal capitalize",
                activeTab === action
                  ? "bg-Secondary-800 text-white"
                  : "border-Grey-50 text-Grey-600 border",
              )}
              onClick={() => setActiveTab(action)}
            >
              {action}
            </button>
          ))}
        </div>
        <div className="flex space-x-2">
          <button
            className={cn(
              "border-Grey-100 rounded-lg border p-2",
              viewMode === "list" ? "text-black" : "text-Grey-200",
            )}
            onClick={() => setViewMode("list")}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 16.5H18.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.25 16.5H5.25667"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 12H18.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.25 12H5.25667"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 7.5H18.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.25 7.5H5.25667"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className={cn(
              "border-Grey-100 rounded-lg border p-2",
              viewMode === "grid" ? "text-black" : "text-Grey-200",
            )}
            onClick={() => setViewMode("grid")}
          >
            {/* Grid Icon Placeholder */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={cn(
          "w-full",
          viewMode === "grid"
            ? "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            : "space-y-6",
        )}
      >
        {orders.map((order) => (
          <div
            key={order.id}
            className="border-Grey-30 rounded-lg border bg-white"
          >
            <div className="bg-Secondary-0 mb-4 flex items-center rounded-t-lg px-4 py-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="mr-2 h-5 w-5 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-Grey-900 text-sm font-semibold md:text-base">
                {order.status}
              </h3>
            </div>
            <div className="text-Grey-700 p-4 text-sm md:p-6 md:text-base">
              <p className="mb-2">
                <span className="text-Grey-400 text-sm font-normal">From:</span>{" "}
                {order.from}
              </p>
              <p className="mb-4">
                <span className="text-Grey-400 text-sm font-normal">To:</span>{" "}
                {order.to}
              </p>
              <div className="flex items-center justify-between text-sm text-Grey-900">
                <div className="flex-start gap-5">
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-1 h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>{order.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M18.25 16.75V15.25C18.2495 14.5853 18.0283 13.9396 17.621 13.4143C17.2138 12.8889 16.6436 12.5137 16 12.3475"
                        stroke="#808897"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13.75 16.75V15.25C13.75 14.4544 13.4339 13.6913 12.8713 13.1287C12.3087 12.5661 11.5456 12.25 10.75 12.25H4.75C3.95435 12.25 3.19129 12.5661 2.62868 13.1287C2.06607 13.6913 1.75 14.4544 1.75 15.25V16.75"
                        stroke="#808897"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M13 3.34753C13.6453 3.51276 14.2173 3.88806 14.6257 4.41427C15.0342 4.94047 15.2559 5.58766 15.2559 6.25378C15.2559 6.91991 15.0342 7.56709 14.6257 8.0933C14.2173 8.61951 13.6453 8.99481 13 9.16003"
                        stroke="#808897"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7.75 9.25C9.40685 9.25 10.75 7.90685 10.75 6.25C10.75 4.59315 9.40685 3.25 7.75 3.25C6.09315 3.25 4.75 4.59315 4.75 6.25C4.75 7.90685 6.09315 9.25 7.75 9.25Z"
                        stroke="#808897"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <span>{order.passengers}</span>
                  </div>
                </div>
                <button className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white">
                  View All Offers {order.offers > 0 && `(${order.offers})`}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
