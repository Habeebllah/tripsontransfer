import Image from "next/image";
import BriefCase from "/public/svgs/briefcase.svg";
import User from "/public/svgs/user.svg";
import { cn } from "@/lib/utils";
import { useFetchVehicleCategory } from "./hooks/use-fetch-vehicle-category";
import { Loader2 } from "lucide-react";

export default function VehicleCategorySelector() {
  const {
    vehicleCategories,
    loadingVehicleCategories,
    errorVehicleCategories,
    handleVehicleSelect,
    from,
    to,
    vehicleCategory,
  } = useFetchVehicleCategory();

  if (from.length === 0 || to.length === 0) {
    return null;
  }

  if (loadingVehicleCategories) {
    return (
      <div className="flex-center w-full">
        <Loader2 className="text-Secondary-900 size-4 animate-spin" />
      </div>
    );
  }

  if (errorVehicleCategories) {
    return (
      <span className="text-Red-100 text-sm">
        Error : {errorVehicleCategories}
      </span>
    );
  }

  return (
    <>
      {/* { Mobile } */}
      <div className="w-full md:hidden">
        <div className="flex size-full items-start gap-5 overflow-x-auto whitespace-nowrap md:hidden">
          {vehicleCategories.map((category) => (
            <div
              key={category.id}
              className={cn(
                "col-start bg-Grey-10 min-w-[120px] cursor-pointer gap-2 rounded-lg border py-2",
                vehicleCategory?.name === category.name
                  ? "border-Primary-800 ring-Primary-800 ring-1"
                  : "border-Grey-10",
              )}
              onClick={() => handleVehicleSelect(category)}
            >
              <div className="col-center w-full gap-3 px-3">
                <Image
                  src={`/images/cars/${category.name.toLocaleLowerCase()}.png`}
                  alt={category.name}
                  width={80}
                  height={50}
                  objectFit="contain"
                />
                <div className="col-start text-Grey-900 gap-1 text-sm">
                  <p className="font-medium">{category.name}</p>
                  <div className="flex items-center gap-1">
                    <Image src={User} alt="passengers" />
                    <span>x {category.no_of_passengers}</span>
                    <Image src={BriefCase} alt="icon" />
                    <span>x {category.no_of_bags}</span>
                  </div>
                </div>
              </div>
              {vehicleCategory?.name === category.name && (
                <div className="flex-between w-full border-t px-4 pt-1">
                  <p className="text-Grey-400 text-xs font-normal">From</p>
                  <p className="text-Primary-800 text-sm font-semibold">
                    ${category.max_estimated_price_per_km}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* { Desktop } */}
      <div className="hidden w-full md:block">
        <div className="hidden grid-cols-2 gap-3 md:grid">
          {vehicleCategories.map((category) => (
            <div
              key={category.id}
              className={cn(
                "col-start bg-Grey-10 cursor-pointer gap-2 rounded-lg border py-2",
                vehicleCategory?.name === category.name
                  ? "border-Primary-800 ring-Primary-800 ring-1"
                  : "border-Grey-10",
              )}
              onClick={() => handleVehicleSelect(category)}
            >
              <div className="flex-start w-full gap-3 px-3">
                <Image
                  src={`/images/cars/${category.name.toLocaleLowerCase()}.png`}
                  alt={category.name}
                  width={80}
                  height={50}
                  objectFit="contain"
                />
                <div className="col-start text-Grey-900 gap-1 text-sm">
                  <p className="font-medium">{category.name}</p>
                  <div className="flex items-center gap-1">
                    <Image src={User} alt="passengers" />
                    <span>x {category.no_of_passengers}</span>
                    <Image src={BriefCase} alt="icon" />
                    <span>x {category.no_of_bags}</span>
                  </div>
                </div>
              </div>
              {vehicleCategory?.name === category.name && (
                <div className="flex-between w-full border-t px-4 pt-1">
                  <p className="text-Grey-400 text-xs font-normal">From</p>
                  <p className="text-Primary-800 text-sm font-semibold">
                    ${category.max_estimated_price_per_km}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
