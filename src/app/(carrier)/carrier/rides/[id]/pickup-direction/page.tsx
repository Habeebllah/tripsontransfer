import BackButton from "@/components/ui/buttons/back-button";
import { Metadata } from "next";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getSingleDriverScheduledOfferApi } from "@/services/apis/carrier-ride.api";
import MapWrapperClient from "@/components/main/carriers/rides/wrapper/map-wrapper";

export const metadata: Metadata = {
  title: "Carrier - Ride Pickup Direction",
};

export default async function page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ offer_type: RequestType; request_id: string }>;
}) {
  const { id } = await params;
  const { offer_type, request_id } = await searchParams;
  const rsp = await getSingleDriverScheduledOfferApi(id, offer_type);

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
      <div className="col-start container gap-6 py-14">
        <div className="flex-between w-full">
          <div className="flex flex-wrap gap-2">
            <BackButton />
            <h1 className="text-Grey-700 text-lg font-medium sm:text-3xl">
              Pickup direction
            </h1>
          </div>
        </div>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </div>
    );
  }

  const { pickup, dropoff, pickup_address, dropoff_address } = rsp.body;

  return (
    <section className="col-start relative h-dvh w-full bg-white pb-20 lg:pb-0">
      <nav className="border-Grey-100 mb-6 w-full border-b px-4 py-4 md:px-6">
        <BackButton className="rounded-full" />
      </nav>
      {id && (pickup_address || pickup) && (dropoff_address || dropoff) && (
        <div className="w-full px-4">
          <MapWrapperClient
            mode="pickup"
            rideId={id}
            pickupAddress={pickup_address ?? pickup}
            dropoffAddress={dropoff_address ?? dropoff}
            request_id={request_id}
            offer_type={offer_type}
          />
        </div>
      )}
    </section>
  );
}
