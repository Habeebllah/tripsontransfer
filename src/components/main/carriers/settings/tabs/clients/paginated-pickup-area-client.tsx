"use client";

import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import Pagination from "@/components/ui/pagination/pagination";
import { getCountryName, getStateName, mapCities } from "@/helpers/location";
import EditPreferredPickupModal from "../modals/edit-preferred-pickup-modal";
import DeletePreferredPickUpModal from "../modals/delete-preferred-pickup-modal";

export default function PaginatedPickupAreaClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<CarrierPreferredPickupArea>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="space-y-6 w-full">
      {paginatedData.data.map((area) => (
        <div key={area.id} className="col-start w-full gap-5">
          <div className="border-Grey-100 mb-4 grid w-full grid-cols-3 gap-4 rounded-xl border px-3 py-4">
            <div className="col-start">
              <h3 className="text-Grey-600 text-sm font-normal">Country</h3>
              <span className="text-Grey-900 text-base font-semibold">
                {getCountryName(area.country)}
              </span>
            </div>
            <div className="col-start">
              <h3 className="text-Grey-600 text-sm font-normal">State/Province</h3>
              <h2 className="text-Grey-900 text-base font-semibold">
                {getStateName(area.country, area.state)}
              </h2>
            </div>
            {/* <div className="col-start w-full gap-1">
              <h3 className="text-Grey-600 text-sm font-normal">Cities</h3>
              <div className="flex flex-wrap items-start justify-start gap-2 sm:items-center">
                {mapCities(area.cities).map((city) => (
                  <h4
                    key={city}
                    className="border-Secondary-900 bg-Secondary-900 rounded-full border px-2 py-1 text-sm font-semibold text-white"
                  >
                    {city}
                  </h4>
                ))}
              </div>
            </div> */}
            <div className="flex w-full items-center justify-end gap-2">
              <EditPreferredPickupModal area={area} />
              <DeletePreferredPickUpModal
                id={String(area.id)}
                name={`${getCountryName(area.country)}`}
              />
            </div>
          </div>
        </div>
      ))}

      <Pagination {...pagination} />
    </div>
  );
}
