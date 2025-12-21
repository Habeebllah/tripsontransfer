import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllDriverDeliveryOffersApi } from "@/services/apis/ride.api";
import { mapToPaginatedResult } from "@/lib/pagination";
import MyDeliveryRequestOfferClient from "../clients/my-delivery-request-offer-client";

export default async function DeliveryOfferRequestTab({
  page,
}: {
  page: number;
}) {
  const rsp = await getAllDriverDeliveryOffersApi({ page });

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

  const deliveryPaginatedData = mapToPaginatedResult(rsp.body, page);

  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {deliveryPaginatedData.data.length === 0 ? (
        <EmptyUI
          content="No Delivery Offer found"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        <MyDeliveryRequestOfferClient paginatedData={deliveryPaginatedData} />
      )}
    </div>
  );
}
