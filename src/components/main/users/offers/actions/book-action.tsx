import BaseButton from "@/components/ui/buttons/base-button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { X } from "lucide-react";
import DynamicSwiper from "@/components/ui/swiper/dynamic-swiper";
import USA from "/public/svgs/flags/usa.svg";
import Spain from "/public/svgs/flags/spain.svg";
import Image from "next/image";

const carImages = [
  "/images/cars/car1.png",
  "/images/cars/car2.png",
  "/images/cars/car3.png",
  "/images/cars/car4.png",
  "/images/cars/car5.png",
  "/images/cars/car6.png",
  "/images/cars/car7.png",
  "/images/cars/car8.png",
  "/images/cars/car9.png",
  "/images/cars/car10.png",
];

export default function BookAction() {
  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <BaseButton className="!w-fit px-6 !py-2">Book</BaseButton>
      </DrawerTrigger>
      <DrawerContent
        aria-describedby={undefined}
        className="max-h-screen min-w-[300px] overflow-x-hidden overflow-y-auto p-0 md:min-w-[668px]"
      >
        <DrawerHeader className="border-Grey-50 w-full border-b p-2">
          <DrawerTitle className="text-Grey-900 flex items-center justify-between text-start text-xl font-semibold md:text-2xl">
            Details
            <DrawerClose>
              <X />
            </DrawerClose>
          </DrawerTitle>
        </DrawerHeader>
        <div className="col-start h-[90vh] gap-5 overflow-y-auto p-3">
          <div className="w-full">
            <DynamicSwiper
              data={carImages}
              renderSlide={(image: string) => (
                <Image
                  src={image}
                  alt="Car image"
                  width={500}
                  height={500}
                  className="!mx-auto !h-auto !w-2/4 rounded-lg !object-contain"
                />
              )}
              showNavigation={true}
              showPagination={false}
              className="flex-center size-full"
              customPaginationClassName="absolute bottom-2 left-1/2 -translate-x-1/2 z-10"
            />
          </div>
          <div className="border-Grey-100 flex w-full items-start justify-between rounded-xl border p-4">
            <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
              Total
            </h3>
            <div className="flex flex-col items-end justify-end gap-3">
              <h4 className="text-Grey-900 text-xl font-semibold md:text-2xl">
                $140
              </h4>
              <p className="text-Grey-700 text-sm font-normal sm:text-base md:text-lg">
                Includes all taxes and fees
              </p>
            </div>
          </div>
          <div className="border-Grey-100 col-start w-full gap-2 rounded-xl border p-4">
            <h3 className="text-Grey-900 text-lg font-semibold sm:text-xl md:text-2xl">
              Languages driver speaks
            </h3>
            <div className="flex-start gap-2">
              <Image src={USA} alt="flag icon" />
              <Image src={Spain} alt="flag icon" />
            </div>
          </div>
          <div className="border-Grey-100 col-start w-full gap-2 rounded-xl border p-4">
            <h3 className="text-Grey-900 text-xl font-semibold md:text-2xl">
              Carrier Info
            </h3>
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Carrier id
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                1356060
              </p>
            </div>
          </div>
          <div className="border-Grey-100 col-start w-full gap-2 rounded-xl border p-4">
            <h3 className="text-Grey-900 text-xl font-semibold md:text-2xl">
              Vehicle Info
            </h3>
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
              <p className="text-Grey-900 text-base font-bold md:text-lg">6</p>
            </div>
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Baggage
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">5</p>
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
                Clolor
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                Black
              </p>
            </div>
          </div>
        </div>
        <div className="border-Grey-100 flex-between w-full border-t px-4 py-4">
          <h3 className="text-2xl font-bold md:text-4xl">$120</h3>
          <BaseButton href="/user/my-orders" className="!w-fit px-8 !py-3">
            Book
          </BaseButton>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
