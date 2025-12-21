import FilterActions from "./actions/filter-actions";
import { getAllTripRequestsApi } from "@/services/apis/ride.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { mapToPaginatedResult } from "@/lib/pagination";
import PaginatedOrderClient from "./clients/paginated-order-client";

export default async function RenderMyOrder({
  status = "all",
  page,
}: {
  status: "all" | "active" | "history";
  page?: number;
}) {
  const rsp = await getAllTripRequestsApi(page);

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

  const paginatedTripOffersData = mapToPaginatedResult(rsp.body, page ?? 1);

  const filteredOrders = paginatedTripOffersData.data.filter((order) => {
    if (status === "all") {
      return true;
    }
    if (status === "active") {
      return ["in_progress", "confirmed", "requesting_offers"].includes(
        order.status.toLowerCase(),
      );
    }
    if (status === "history") {
      return ["cancelled", "completed"].includes(order.status.toLowerCase());
    }
    return true;
  });

  return (
    <div className="col-start w-full gap-5">
      <FilterActions activeStatus={status} />

      <div className="w-full space-y-6">
        {filteredOrders.length === 0 ? (
          <div className="w-full rounded-lg bg-white">
            <EmptyUI />
          </div>
        ) : (
          <PaginatedOrderClient paginatedData={paginatedTripOffersData} />
        )}
      </div>
    </div>
  );
}
