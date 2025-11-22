import ChatIcon from "@/components/main/carriers/sidebar/icons/chat-icon";
import CarImageIcon from "@/components/main/icons/car-image-icon";
import DistanceIcon from "@/components/main/icons/distance-icon";
import GuageIcon from "@/components/main/icons/guage-icon";
import CancelTripAction from "@/components/main/users/my-orders/modals/cancel-trip-action";
import CancelledModal from "@/components/main/users/my-orders/modals/cancelled-modal";
import InProgressModal from "@/components/main/users/my-orders/modals/in-progress-modal";
import PickUpModal from "@/components/main/users/my-orders/modals/pickup-modal";
import { Badge } from "@/components/ui/badge";
import BackButton from "@/components/ui/buttons/back-button";
import BaseButton from "@/components/ui/buttons/base-button";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { offers, orders } from "@/mocks/offers";
import {
  Calendar,
  Download,
  IdCard,
  Luggage,
  MoveDown,
  Phone,
  PlaneLanding,
  TriangleAlert,
  User,
  Users,
} from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Order Details",
};

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const order = orders.find((order) => {
    return order.id === id;
  });

  if (!order) return redirect("/user/my-orders");

  return (
    <main>
      <section className="bg-Grey-10 w-full">
        <div className="col-start container gap-6 py-14">
          <div className="flex-between w-full">
            <div className="flex flex-wrap gap-2">
              <BackButton />
              <h1 className="text-Grey-700 text-lg font-medium sm:text-3xl">
                Order detail
              </h1>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <h4 className="text-Grey-900 text-sm font-normal md:text-base">
                {id}
              </h4>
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
            </div>
          </div>
          <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
            <div className="col-start w-full gap-7">
              <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                <div className="border-Grey-50 w-full border-b px-4 py-2">
                  <h2 className="text-Grey-900 text-base font-semibold">
                    Trip Details
                  </h2>
                </div>
                <div className="w-full space-y-4 px-4 pb-5">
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
                            <span className="text-Grey-400 text-sm">
                              Drop-off
                            </span>
                            <p className="md:text-base">{order.to || "N/A"}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <ul className="col-start text-Grey-900 gap-2 text-sm font-medium md:text-base">
                    <li className="flex items-center gap-2">
                      <Calendar className="text-Grey-400 size-4" />
                      <span>{order.date}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <GuageIcon />
                      <span>Estimated arrival 01:12 pm (32m)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <DistanceIcon />
                      <span>Distance 35 km / 22 Miles</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="text-Grey-400 size-4" />
                      <span>{order.passengers} Adults</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Luggage className="text-Grey-400 size-4" />
                      <span>3</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <PlaneLanding className="text-Grey-400 size-4" />
                      <span>AX29CD</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <IdCard className="text-Grey-400 size-4" />
                      <span>John Doe</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Image
                        src={"/svgs/chat.svg"}
                        alt="chat icon"
                        width={18}
                        height={18}
                        className="size-4"
                      />
                      <span>Lorum Ipsum</span>
                    </li>
                  </ul>
                  {order.status.toLocaleLowerCase() !== "cancelled" && (
                    <CancelTripAction id={id} />
                  )}
                </div>
              </div>
              <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                <div className="border-Grey-50 w-full border-b px-4 py-2">
                  <h2 className="text-Grey-900 text-base font-semibold">
                    Status
                  </h2>
                </div>
                <div className="w-full px-4 pb-5">
                  <div className="flex-start h-[200px] gap-5">
                    <div className="flex h-full flex-col items-center justify-between">
                      <div
                        className={cn(
                          "bg-Primary-300 size-4 rounded-full md:size-6",
                          order.status.toLocaleLowerCase() === "cancelled" &&
                            "bg-Red-100",
                        )}
                      />
                      <div
                        className={cn(
                          "bg-Grey-100 w-0.5 flex-grow",
                          order.status.toLocaleLowerCase() === "in-progress" &&
                            "bg-Primary-300",
                          order.status.toLocaleLowerCase() === "cancelled" &&
                            "bg-Red-100",
                        )}
                      />
                      <div
                        className={cn(
                          "border-Grey-100 size-4 rounded-full border md:size-6",
                          order.status.toLocaleLowerCase() === "in-progress" &&
                            "border-Primary-300",
                          order.status.toLocaleLowerCase() === "cancelled" &&
                            "border-Red-100 bg-Red-100",
                        )}
                      />
                      <div className="bg-Grey-100 w-0.5 flex-grow" />
                      <div className="border-Grey-100 size-4 rounded-full border md:size-6" />
                    </div>
                    <div className="flex h-full flex-col items-start justify-between">
                      <div className="col-start text-Grey-90 gap-1">
                        <h4 className="text-sm md:text-base">
                          Paid & Confirmed
                        </h4>
                        <p className="text-Grey-400 text-xs md:text-sm">
                          {order.date}
                        </p>
                      </div>
                      <div className="col-start text-Grey-400 gap-1 font-medium">
                        <h4 className="text-sm md:text-base">In progress</h4>
                        <p className="text-xs md:text-sm">-</p>
                      </div>
                      <div className="col-start text-Grey-400 gap-1 font-medium">
                        <h4 className="text-sm md:text-base">Completed</h4>
                        <p className="text-xs md:text-sm">-</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* DRIVER INFO */}
            <div className="col-start w-full gap-5">
              {order.status.toLocaleLowerCase() === "cancelled" && (
                <CancelledModal />
              )}
              {order.status.toLocaleLowerCase() === "confirmed" && (
                <PickUpModal id={id} />
              )}
              {order.status.toLocaleLowerCase() === "in-progress" && (
                <InProgressModal id={id} />
              )}
              <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                <div className="border-Grey-50 w-full border-b px-4 py-2">
                  <h2 className="text-Grey-900 text-base font-semibold">
                    Driver Details
                  </h2>
                </div>
                <div className="flex w-full flex-wrap gap-4 px-4 pb-5">
                  <button
                    type="button"
                    className="flex-center border-Grey-100 text-Grey-900 gap-2 rounded-full border px-3 py-2 text-sm font-medium md:text-base"
                  >
                    <User className="text-Grey-400 size-5" />
                    John Doe
                  </button>
                  <button
                    type="button"
                    className="flex-center border-Grey-100 text-Grey-900 gap-2 rounded-full border px-3 py-2 text-sm font-medium md:text-base"
                  >
                    <Phone className="text-Grey-400 size-5" />
                    081234567890
                  </button>
                  <button
                    type="button"
                    className="flex-center border-Grey-100 text-Grey-900 gap-2 rounded-full border px-3 py-2 text-sm font-medium md:text-base"
                  >
                    <ChatIcon />
                    Chat Driver
                  </button>
                </div>
              </div>
              <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                <div className="border-Grey-50 w-full border-b px-4 py-2">
                  <h2 className="text-Grey-900 text-base font-semibold">
                    Vehicle Details
                  </h2>
                </div>
                <div className="grid w-full grid-cols-1 gap-4 px-4 pb-5 md:grid-cols-[327px_1fr]">
                  <div className="col-start w-full gap-4">
                    <div className="bg-Grey-25 flex-center min-h-[200px] w-full rounded-lg">
                      {/* <Image
                      src={"/images/cars/car1.png"}
                      alt="car photo"
                      width={320}
                      height={200}
                      className="!h-auto !w-full"
                    /> */}
                      <CarImageIcon />
                    </div>
                    <h3 className="text-Grey-500 flex-start gap-5 text-base font-medium md:text-lg">
                      <span>License Plate</span>{" "}
                      <span className="text-Grey-900 text-lg font-bold md:text-xl">
                        689 8YG 88
                      </span>
                    </h3>
                  </div>

                  <div className="col-start w-full gap-2">
                    <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Brand
                      </p>
                      <p className="text-Grey-900 text-base font-bold md:text-lg">
                        Ford
                      </p>
                    </div>
                    <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Model
                      </p>
                      <p className="text-Grey-900 text-base font-bold md:text-lg">
                        Expedition
                      </p>
                    </div>
                    <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Class
                      </p>
                      <p className="text-Grey-900 text-base font-bold md:text-lg">
                        SUV
                      </p>
                    </div>
                    <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Passengers
                      </p>
                      <p className="text-Grey-900 text-base font-bold md:text-lg">
                        6
                      </p>
                    </div>
                    <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Baggage
                      </p>
                      <p className="text-Grey-900 text-base font-bold md:text-lg">
                        5
                      </p>
                    </div>
                    <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Year
                      </p>
                      <p className="text-Grey-900 text-base font-bold md:text-lg">
                        2024
                      </p>
                    </div>
                    <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Color
                      </p>
                      <p className="text-Grey-900 text-base font-bold md:text-lg">
                        Black
                      </p>
                    </div>
                    <div className="grid w-full grid-cols-2">
                      <p className="text-Grey-500 text-base font-medium md:text-lg">
                        Amenity
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {offers.map((item, idx) => (
                          <Image
                            key={idx}
                            src={item}
                            alt="offer icons"
                            width={20}
                            height={20}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={cn(
                  "grid w-full grid-cols-1 gap-5",
                  order.status.toLocaleLowerCase() === "cancelled"
                    ? ""
                    : "md:grid-cols-2",
                )}
              >
                <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                  <div className="border-Grey-50 flex-between w-full border-b px-4 py-2">
                    <h2 className="text-Grey-900 text-base font-semibold">
                      Billing
                    </h2>
                    <span className="text-Green-400 text-sm font-semibold md:text-base">
                      Paid
                    </span>
                  </div>
                  <div className="col-start w-full gap-4 px-4 pb-5">
                    <div className="flex-between text-Grey-700 w-full text-sm md:text-base">
                      <h5>Price</h5>
                      <h4 className="font-semibold">${order.price}</h4>
                    </div>
                    <div className="flex-between text-Grey-700 w-full text-sm md:text-base">
                      <h5>Discount</h5>
                      <h4 className="text-Green-400 font-semibold">
                        (-10%) $12
                      </h4>
                    </div>
                    <div className="flex-between text-Grey-700 border-Grey-100 mt-3 w-full border-t pt-4 text-sm md:text-base">
                      <h5>Total</h5>
                      <h4 className="text-lg font-semibold md:text-xl">$108</h4>
                    </div>
                    <BaseButton className="border-Grey-100 flex-center !text-Grey-900 gap-2 border !bg-white">
                      <Download className="size-5" />
                      <span>Download Receipt</span>
                    </BaseButton>
                  </div>
                </div>
                {["confirmed", "in-progress", "completed"].includes(
                  order.status.toLocaleLowerCase(),
                ) && (
                  <div className="col-start border-Grey-100 w-full gap-5 rounded-xl border bg-white">
                    <div className="border-Grey-50 flex-between w-full border-b px-4 py-2">
                      <h2 className="text-Grey-900 text-base font-semibold">
                        Contact Support
                      </h2>
                      <span className="text-Green-400 text-sm font-semibold md:text-base">
                        Paid
                      </span>
                    </div>
                    <div className="col-start w-full gap-4 px-4 pb-5">
                      <p className="text-Grey-400 text-sm font-normal md:text-base">
                        Don&apos;t panic, you can contact the available contacts
                        to get help
                      </p>
                      <BaseButton className="!bg-Red-100 hover:!bg-Red-100/60 flex-center gap-2">
                        <TriangleAlert /> Get help
                      </BaseButton>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
