import AvailableOffers from "@/components/main/users/offers/available-offers";
import BackButton from "@/components/ui/buttons/back-button";
import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { getSingleTripRequestsApi } from "@/services/apis/ride.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { formatLabel } from "@/helpers/string";
import TripInfo from "@/components/main/users/my-orders/trip-info";

export const metadata: Metadata = {
  title: "Available Offerings",
};

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rsp = await getSingleTripRequestsApi(id);
  console.log("🚀 ~ page ~ rsp:", rsp)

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
              Ride Details
            </h1>
          </div>
        </div>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </div>
    );
  }

  const data = rsp.body;

  return (
    <main className="container py-8">
      <div className="mb-5 flex w-full flex-col items-start justify-start gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex-start gap-2">
          <BackButton />{" "}
          <h1 className="text-Grey-700 text-2xl font-medium md:text-3xl">
            Ride Details
          </h1>
        </div>
        <div className="flex-start gap-3">
          <span className="text-Grey-900 text-sm font-normal md:text-base">
            {data.book_id}
          </span>
          <Badge
            className={cn(
              "rounded-lg px-2 py-1 text-xs font-semibold capitalize",
              StatusColorsMap[
                data.status.toLowerCase() as keyof typeof StatusColorsMap
              ],
            )}
          >
            {formatLabel(data.status)}
          </Badge>
        </div>
      </div>
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[880px_1fr]">
        <AvailableOffers
          offers={data.offers}
          offers_count={data.offers_count}
          vehicle_category_details={data.vehicle_category_details}
        />
        <TripInfo
          pickup={data.pickup}
          dropoff={data.dropoff}
          pickup_date={data.pickup_date}
          pickup_time={data.pickup_time}
          dropoff_date={data.dropoff_date}
          dropoff_time={data.dropoff_time}
          vehicle_category_name={data.vehicle_category_name}
          vehicle_category_details={data.vehicle_category_details}
          recommended_price={data.recommended_price}
          name_to_hold={data.name_to_hold}
          flight_number={data.flight_number}
          comment={data.comment}
          distance={data.distance}
          distance_unit={data.distance_unit}
          estimated_time={data.estimated_time}
          kids={data.kids}
          adults={data.adults}
          luggage={data.luggage}
        />
      </section>
    </main>
  );
}
