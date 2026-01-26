import ErrorUI from "@/components/ui/error-ui/error-ui";
import CreatePreferredPickupModal from "./modals/create-preferred-pickup-modal";
import { getPreferredPickupAreasApi } from "@/services/apis/carrier.api";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { mapToPaginatedResult } from "@/lib/pagination";
import PaginatedPickupAreaClient from "./clients/paginated-pickup-area-client";

export default async function PreferredPickupAreasTab({
  page,
}: {
  page: number;
}) {
  const rsp = await getPreferredPickupAreasApi();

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
      <div className="col-center gap-5">
        <h2 className="text-xl font-semibold text-black">
         Preferred Pick-up Country & Provinces/States
        </h2>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </div>
    );
  }

  const paginatedPreferredPickupAreasData = mapToPaginatedResult(
    rsp.body,
    page,
  );

  return (
    <div className="col-center gap-5 rounded-lg">
      <h2 className="text-lg font-bold text-gray-800">
        Preferred Operating Countries & Provinces/States
      </h2>
      {paginatedPreferredPickupAreasData.data.length === 0 ? (
        <div className="w-full rounded-lg bg-white">
          <EmptyUI content="No preferred areas added yet" />
        </div>
      ) : (
        <PaginatedPickupAreaClient
          paginatedData={paginatedPreferredPickupAreasData}
        />
      )}
      <CreatePreferredPickupModal />
    </div>
  );
}
