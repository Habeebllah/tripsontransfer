import Image from "next/image";
import { cn } from "@/lib/utils";
import { useFetchVehicleCategory } from "./hooks/use-fetch-vehicle-category";
import { getCurrencySymbol } from "@/lib/currency";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";

export default function VehicleCategorySelector({
  vehicleCategories,
}: {
  vehicleCategories: VehicleCategory[];
}) {
  const { handleVehicleSelect, vehicleCategory } = useFetchVehicleCategory();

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
          {vehicleCategories.length === 0 ? (
            <EmptyUI content="No vehicle found!" />
          ) : (
            vehicleCategories.map((category) => (
              <div
                key={category.id}
                className={cn(
                  "col-start bg-Grey-10 relative min-w-30 cursor-pointer gap-2 rounded-lg border py-2",
                  vehicleCategory?.name === category.name
                    ? "border-Primary-800 ring-Primary-800 ring-1"
                    : "border-Grey-10",
                )}
                onClick={() => {
                  handleVehicleSelect(category);
                }}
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
                      <Image
                        src="/svgs/user.svg"
                        alt="passengers"
                        width={16}
                        height={16}
                      />
                      <span>x {category.no_of_passengers}</span>
                      <Image
                        src="/svgs/briefcase.svg"
                        alt="icon"
                        width={16}
                        height={16}
                      />
                      <span>x {category.no_of_bags}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* { Desktop } */}
      <div className="hidden w-full md:block">
        <div className="hidden grid-cols-2 gap-3 md:grid xl:grid-cols-3">
          {vehicleCategories.length === 0 ? (
            <div className="flex-center md:col-span-2 xl:col-span-3">
              <EmptyUI content="No vehicle found!" />
            </div>
          ) : (
            vehicleCategories.map((category) => (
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
                  {getCurrencySymbol(category.currency as CurrencyCode) ??
                    "USD"}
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
                      <Image
                        src="/svgs/user.svg"
                        alt="passengers"
                        width={16}
                        height={16}
                      />
                      <span>x {category.no_of_passengers}</span>
                      <Image
                        src="/svgs/briefcase.svg"
                        alt="icon"
                        width={16}
                        height={16}
                      />
                      <span>x {category.no_of_bags}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
