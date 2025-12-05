import BaseButton from "@/components/ui/buttons/base-button";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllVehiclesApi } from "@/services/apis/carrier.api";
import Image from "next/image";
import { use } from "react";
import DeleteVehicleModal from "./vehicle/modals/delete-vehicle-modal";
import Link from "next/link";

export default function VehicleTab() {
  const rsp = use(getAllVehiclesApi());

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

  const vehicles = rsp.body.results;

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Vehicles</h2>
      {vehicles.length === 0 ? (
        <div className="w-full rounded-lg bg-white">
          <EmptyUI
            iconSource="/svgs/no-ride.svg"
            content="No Vehicles"
            descripton="All Vehicle will be shown here."
          />
        </div>
      ) : (
        vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="border-Grey-100 relative flex w-full flex-wrap gap-6 rounded-lg border p-4"
          >
            <Image
              src={
                vehicle.primary_picture
                  ? vehicle.primary_picture
                  : "/svgs/no-ride.svg"
              }
              alt={`${vehicle.brand} Vehicle image`}
              width={100}
              height={100}
              className="rounded object-cover"
            />
            <div className="col-start flex-1 gap-2">
              <div className="flex-between w-full">
                <h3 className="text-lg font-semibold">{vehicle.brand} {vehicle.model}</h3>
                <div className="flex items-center justify-end gap-2">
                  <Link href={`/carrier/settings/vehicle/${vehicle.id}/edit`}>
                    <Image
                      src={"/svgs/edit.svg"}
                      alt="edit icon"
                      width={20}
                      height={20}
                    />
                  </Link>
                  <DeleteVehicleModal id={vehicle.id} brand={`${vehicle.brand} ${vehicle.model}`} />
                </div>
              </div>
              <div className="flex-start gap-2">
                <span className="text-lg font-semibold">{vehicle.year}</span>
                <div className="bg-Primary-300 size-2 rounded-full" />
                <span className="border-Grey-100 bg-Grey-10 rounded-full border px-2 py-1.5 text-xs font-semibold">
                  {vehicle.plate_number}
                </span>
              </div>
              <div className="flex-start gap-3">
                <h6 className="text-lg font-semibold">Comfort</h6>
                <div className="flex-start gap-1.5">
                  <Image
                    src={"/svgs/user.svg"}
                    alt="user icon"
                    className="size-4"
                    width={16}
                    height={16}
                  />
                  <span className="font-interSemibold text-grey-900 text-base">
                    X {vehicle.no_of_passengers}
                  </span>
                  <Image
                    src={"/svgs/briefcase.svg"}
                    alt="briefcase icon"
                    className="size-4"
                    width={16}
                    height={16}
                  />
                  <span className="font-interSemibold text-grey-900 text-base">
                    X {vehicle.no_of_luggage}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
      <BaseButton
        href="/carrier/settings/vehicle/add"
        className="bg-Grey-900! hover:bg-Grey-90! w-full"
      >
        Add Vehicle
      </BaseButton>
    </div>
  );
}
