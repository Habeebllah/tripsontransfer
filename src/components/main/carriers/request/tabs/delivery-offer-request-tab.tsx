import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllDriverDeliveryOffersApi } from "@/services/apis/ride.api";
import DeliveryRequestOfferCard from "../delivery-request-offer-card";

export default async function DeliveryOfferRequestTab() {
  const rsp = await getAllDriverDeliveryOffersApi();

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

  const newDeliveryRequestData = rsp.body.results;

  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {newDeliveryRequestData.length === 0 ? (
        <EmptyUI
          content="No request is available currently"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        newDeliveryRequestData.map((request) => (
          <DeliveryRequestOfferCard offer={request} key={request.id} />
        ))
      )}
    </div>
  );
}
