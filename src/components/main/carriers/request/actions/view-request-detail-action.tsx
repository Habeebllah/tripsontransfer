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
import useCountdown from "@/hooks/useCountdown";
import { useMemo } from "react";

export default function ViewRequestDetailAction() {
  const isReturnTrip = false;

  const targetDate = useMemo(() => {
    const date = new Date();
    date.setHours(date.getHours() + 1);
    date.setMinutes(date.getMinutes() + 15);
    date.setSeconds(date.getSeconds() + 30);
    return date;
  }, []);

  const { hours, minutes, seconds } = useCountdown(targetDate);

  const formattedTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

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
              21720651{" "}
              <span className="text-Grey-400 block text-sm font-semibold">
                a day ago
              </span>
            </span>
            <DrawerClose>
              <X />
            </DrawerClose>
          </DrawerTitle>
        </DrawerHeader>
        <div className="col-start h-[90vh] gap-5 overflow-y-auto px-4 py-5">
          <span className="text-sm font-semibold">
            Sun 28 Sep &bull; 4:41 PM
          </span>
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
                <p className="text-Grey-400 text-sm font-medium">Pickup</p>
                <p className="text-sm font-normal md:text-base">
                  94648 Murphy Wells, Jonstad 15893,Nayasharak Point
                </p>
              </div>
              <div className="text-Aqua-300 flex items-center gap-4 text-sm font-semibold">
                <span className="flex-start gap-1">
                  <Map className="size-4" /> {"41km"}
                </span>
                <span className="flex-start gap-1">
                  <Clock4 className="size-4" /> {"~ 52 Mins"}
                </span>
              </div>
              <div>
                <p className="text-Grey-400 text-sm font-medium">Drop-off</p>
                <p className="text-sm font-normal md:text-base">
                  94648 Murphy Wells, Jonstad 15893,Nayasharak Point
                </p>
              </div>
            </div>
          </div>
          <div className="col-start gap-2">
            <h4 className="text-Grey-900 text-sm font-medium">
              Transport types
            </h4>
            <span className="bg-Aqua-0 border-Aqua-25 rounded-full border px-4 py-2 text-xs font-semibold">
              Economy
            </span>
          </div>
          <div className="flex-start gap-3">
            <Users className="text-Grey-400 size-5" />

            <p>Adult {2}</p>
          </div>
          <div className="flex-start gap-3">
            <Image src={KidSeat} alt="kid-seat icon" />

            <p>Kids {0}</p>
          </div>
          <div className="flex-start gap-3">
            <Luggage className="text-Grey-400 size-5" />

            <p>Luggage {2}</p>
          </div>
          <div className="flex-start gap-3">
            <PlaneLanding className="text-Grey-400 size-5" />

            <p>AX29CD</p>
          </div>
          <div className="flex-start gap-3">
            <Image className="size-5" src={Chat} alt="chat seat" />

            <p>Lorum Ipsum</p>
          </div>

          {/* New UI element */}
          <div className="bg-Aqua-0 border-Aqua-25 w-full rounded-lg border p-3">
            <p className="text-Aqua-300 text-sm font-semibold">
              Expires in {formattedTime}
            </p>
          </div>

          <div className="border-Grey-100 w-full rounded-lg border p-4">
            <div className="flex items-center gap-4">
              <div className="bg-Grey-50 size-[100px] rounded-md"></div>
              <div className="col-start gap-3">
                <h5 className="text-Grey-900 text-lg font-semibold">
                  Toyota Avalon
                </h5>
                <div className="flex-start gap-2">
                  <p className="text-Grey-600 text-sm font-medium md:text-base">
                    2020
                  </p>
                  <span className="bg-Green-300 size-2 rounded-full" />
                  <span className="bg-Grey-50 text-Grey-600 rounded px-3 py-1.5 text-xs font-medium">
                    IKE4340
                  </span>
                </div>
                <div className="flex-start gap-3">
                  <p className="text-sm font-semibold md:text-base">Comfort</p>
                  <div className="flex-start gap-1">
                    <Users className="size-4" fill="#000" />
                    <p className="text-sm font-medium">X 6</p>
                  </div>
                  <div className="flex-start gap-1">
                    <Luggage className="size-4" fill="#000" />
                    <p className="text-sm font-semibold md:text-base">X 6</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-Grey-100 flex-between w-full border-t px-6 py-4">
          <div className="col-start gap-1">
            <h6 className="text-Grey-600 text-xs font-medium">Offered price</h6>
            <h3 className="text-2xl font-bold md:text-4xl">$120</h3>
          </div>
          <CancelOfferAction id="john" />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
