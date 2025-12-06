import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllDriverRideOffersApi } from "@/services/apis/ride.api";
import MyRequestOfferCard from "../my-request-offer-card";

export default async function MyRequestOfferTab() {
  const rsp = await getAllDriverRideOffersApi();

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

  const requestWithMyOfferData = rsp.body.results;
  console.log(
    "🚀 ~ MyRequestOfferTab ~ requestWithMyOfferData:",
    requestWithMyOfferData,
  );

  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {requestWithMyOfferData.length === 0 ? (
        <EmptyUI
          content="No request is available currently"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        requestWithMyOfferData.map((offer) => (
          <MyRequestOfferCard key={offer.id} offer={offer} />
        ))
      )}
    </div>
  );
}
