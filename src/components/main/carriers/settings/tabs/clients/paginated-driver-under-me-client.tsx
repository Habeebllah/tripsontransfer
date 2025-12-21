"use client";

import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import Pagination from "@/components/ui/pagination/pagination";
import DeleteDriverUnderMeModal from "../modals/delete-driver-under-me-modal";
import RenderEmptyDriverButton from "../../actions/render-empty-driver-button";

export default function PaginatedDriverUnderMeClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<CarrierVehicleDriver>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="space-y-6 w-full">
      {paginatedData.data.map((user) => (
        <div key={user.id} className="col-start relative w-full gap-5">
          <div className="absolute top-2 right-4">
            <DeleteDriverUnderMeModal
              id={String(user.id)}
              name={`${user.fullname}`}
            />
          </div>
          <div className="col-start border-Grey-100 mb-4 w-full gap-4 rounded-xl border px-3 py-4">
            <span className="text-Grey-900 text-sm font-normal capitalize">
              {user.role}
            </span>
            <h2 className="text-Grey-900 text-lg font-medium md:text-xl">
              {user.fullname ?? ""}
            </h2>
            <div className="flex flex-wrap items-start justify-start gap-2 sm:items-center">
              {/* <h4 className="border-Grey-100 bg-Grey-10 text-Grey-900 rounded-lg border px-2 py-1.5 text-sm font-semibold md:text-base">
                  {user.email ?? ""}
                </h4> */}
              <p className="text-Grey-900 text-sm font-medium md:text-base">
                {user.email ?? ""}
              </p>
            </div>
          </div>
          <RenderEmptyDriverButton />
        </div>
      ))}

      <Pagination {...pagination} />
    </div>
  );
}
