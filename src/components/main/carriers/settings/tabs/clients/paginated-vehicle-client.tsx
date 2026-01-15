"use client";

import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import Pagination from "@/components/ui/pagination/pagination";
import Image from "next/image";
import Link from "next/link";
import DeleteVehicleModal from "../vehicle/modals/delete-vehicle-modal";

export default function PaginatedVehicleClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<CarrierVehicleList>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="w-full space-y-6">
      {paginatedData.data.map((vehicle) => (
        <div
          key={vehicle.id}
          className="border-Grey-100 relative flex w-full flex-col gap-6 rounded-lg border p-4 md:flex-row"
        >
          <div className="relative size-[180px] rounded">
            <Image
              src={
                vehicle.primary_picture
                  ? vehicle.primary_picture
                  : "/svgs/no-ride.svg"
              }
              alt={`${vehicle.brand} Vehicle image`}
              fill
              className="rounded object-cover"
            />
          </div>
          <div className="col-start flex-1 gap-2">
            <div className="flex-between w-full">
              <h3 className="text-sm font-semibold sm:text-base md:text-lg">
                {vehicle.brand} {vehicle.model}
              </h3>
              <div className="flex items-center justify-end gap-2">
                <Link href={`/carrier/settings/vehicle/${vehicle.id}/edit`}>
                  <Image
                    src={"/svgs/edit.svg"}
                    alt="edit icon"
                    width={20}
                    height={20}
                  />
                </Link>
                <DeleteVehicleModal
                  id={vehicle.id}
                  brand={`${vehicle.brand} ${vehicle.model}`}
                />
              </div>
            </div>
            <div className="flex-start gap-2">
              <span className="text-sm font-semibold sm:text-base md:text-lg">
                {vehicle.year}
              </span>
              <div className="bg-Primary-300 size-2 rounded-full" />
              <span className="border-Grey-100 bg-Grey-10 rounded-full border px-2 py-1.5 text-xs font-semibold">
                {vehicle.plate_number}
              </span>
            </div>
            <div className="flex-start gap-3">
              {/* <h6 className="text-lg font-semibold">Comfort</h6> */}
              <div className="flex-start gap-1.5">
                <Image
                  src={"/svgs/user.svg"}
                  alt="user icon"
                  className="size-4"
                  width={16}
                  height={16}
                />
                <span className="font-interSemibold text-xs sm:text-sm md:text-base">
                  X {vehicle.no_of_passengers}
                </span>
                <Image
                  src={"/svgs/briefcase.svg"}
                  alt="briefcase icon"
                  className="size-4"
                  width={16}
                  height={16}
                />
                <span className="font-interSemibold text-xs sm:text-sm md:text-base">
                  X {vehicle.no_of_luggage}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}

      <Pagination {...pagination} />
    </div>
  );
}
