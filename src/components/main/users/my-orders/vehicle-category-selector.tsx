import Image from "next/image";
import BriefCase from "/public/svgs/briefcase.svg";
import User from "/public/svgs/user.svg";
import { cn } from "@/lib/utils";
import { useFetchVehicleCategory } from "./hooks/use-fetch-vehicle-category";
import { useApplication } from "@/context/application-context";
import { getCurrencySymbol } from "@/lib/currency";
import { useMemo } from "react";
import { dedupeById, resolveCountryFromAddress } from "@/helpers/string";

export default function VehicleCategorySelector({
  vehicleCategories,
}: {
  vehicleCategories: VehicleCategory[];
}) {
  const { currency, userInfo } = useApplication();

  const { handleVehicleSelect, from, vehicleCategory } =
    useFetchVehicleCategory();

  /**
   * Normalize "from" string once
   */
  const normalizedFrom = from?.toLowerCase() ?? "";

  const resolvedCountry = useMemo(() => {
    return resolveCountryFromAddress(
      normalizedFrom,
      vehicleCategories,
      userInfo?.country,
    );
  }, [normalizedFrom, userInfo?.country, vehicleCategories]);

  const filteredVehicleCategories = useMemo(() => {
    if (!resolvedCountry) return [];

    const filtered = vehicleCategories.filter(
      (c) => c.country === resolvedCountry && c.currency === currency.code,
    );

    return dedupeById(filtered);
  }, [vehicleCategories, resolvedCountry, currency.code]);

  return (
    <div className="col-start w-full">
      <label
        htmlFor="select_vehicle_type"
        className="text-sm font-semibold md:text-base"
      >
        Select Vehicle type
      </label>
      {/* { Mobile } */}
      <div className="w-full md:hidden">
        <div className="flex size-full items-start gap-5 overflow-x-auto whitespace-nowrap md:hidden">
          {filteredVehicleCategories.map((category) => (
            <div
              key={category.id}
              className={cn(
                "col-start bg-Grey-10 relative min-w-[120px] cursor-pointer gap-2 rounded-lg border py-2",
                vehicleCategory?.name === category.name
                  ? "border-Primary-800 ring-Primary-800 ring-1"
                  : "border-Grey-10",
              )}
              onClick={() => handleVehicleSelect(category)}
            >
              <div className="flex w-full items-center justify-end px-3">
                <span className="text-Primary-300 text-sm md:text-base">
                  {getCurrencySymbol(category.currency as CurrencyCode) ??
                    "USD"}
                </span>
              </div>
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
            </div>
          ))}
        </div>
      </div>

      {/* { Desktop } */}
      <div className="hidden w-full md:block">
        <div className="hidden grid-cols-2 gap-3 md:grid xl:grid-cols-3">
          {filteredVehicleCategories.map((category) => (
            <div
              key={category.id}
              className={cn(
                "col-start bg-Grey-10 relative cursor-pointer gap-2 rounded-lg border py-2",
                vehicleCategory?.name === category.name
                  ? "border-Primary-800 ring-Primary-800 ring-1"
                  : "border-Grey-10",
              )}
              onClick={() => handleVehicleSelect(category)}
            >
              <span className="text-Primary-300 absolute top-2 right-2 text-sm md:text-base">
                {getCurrencySymbol(category.currency as CurrencyCode) ?? "USD"}
              </span>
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
