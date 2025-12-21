import BaseButton from "@/components/ui/buttons/base-button";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllVehiclesApi } from "@/services/apis/carrier.api";
import { mapToPaginatedResult } from "@/lib/pagination";
import PaginatedVehicleClient from "./clients/paginated-vehicle-client";

export default async function VehicleTab({ page }: { page: number }) {
  const rsp = await getAllVehiclesApi();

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

  const paginatedVehicleData = mapToPaginatedResult(rsp.body, page);

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Vehicles</h2>
      {paginatedVehicleData.data.length === 0 ? (
        <div className="w-full rounded-lg bg-white">
          <EmptyUI
            iconSource="/svgs/no-ride.svg"
            content="No Vehicles"
            descripton="All Vehicle will be shown here."
          />
        </div>
      ) : (
        <PaginatedVehicleClient paginatedData={paginatedVehicleData} />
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
