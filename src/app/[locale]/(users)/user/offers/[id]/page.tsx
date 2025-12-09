import BookingInfo from "@/components/main/users/my-orders/booking-info";
import AvailableOffers from "@/components/main/users/offers/available-offers";
import BackButton from "@/components/ui/buttons/back-button";
import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";
import { getAllAvailableRidesOfferApi } from "@/services/apis/ride.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";

export const metadata: Metadata = {
  title: "Available Offerings",
};

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rsp = await getAllAvailableRidesOfferApi(id);
  console.log("🚀 ~ page ~ rsp:", rsp);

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
          <div className="flex-start gap-3">
            <span className="text-Grey-900 text-sm font-normal md:text-base">
              {id}
            </span>
          </div>
        </div>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </div>
    );
  }

  const offers = rsp.body.results;

  if (offers.length === 0) {
    return (
      <div className="col-start container gap-6 py-14">
        <div className="flex-between w-full">
          <div className="flex flex-wrap gap-2">
            <BackButton />
            <h1 className="text-Grey-700 text-lg font-medium sm:text-3xl">
              Ride Details
            </h1>
          </div>
          <div className="flex-start gap-3">
            <span className="text-Grey-900 text-sm font-normal md:text-base">
              {id}
            </span>
          </div>
        </div>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <EmptyUI content="No Offers yet" />
        </div>
      </div>
    );
  }

  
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
            BK-2025-001234
          </span>
          <Badge
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-semibold capitalize",
              StatusColorsMap["pending"],
            )}
          >
            Pending
          </Badge>
        </div>
      </div>
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[880px_1fr]">
        <AvailableOffers />
        <BookingInfo showOtherInfo={false} />
      </section>
    </main>
  );
}
