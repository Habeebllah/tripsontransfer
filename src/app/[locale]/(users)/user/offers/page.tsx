import BookingInfo from "@/components/main/users/my-orders/booking-info";
import AvailableOffers from "@/components/main/users/offers/available-offers";
import BackButton from "@/components/ui/buttons/back-button";
import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { StatusColorsMap } from "@/helpers/status";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Available Offerings",
};

export default function page() {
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
