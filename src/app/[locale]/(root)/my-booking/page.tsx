import AdditionalInfo from "@/components/main/users/my-orders/additional-info";
import BookingInfo from "@/components/main/users/my-orders/booking-info";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllVehicleCategoriesApi } from "@/services/apis/ride.api";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "My Booking",
};

export default function Page(props: {
  searchParams: Promise<{ tab: RideTab }>;
}) {
  const { tab } = use(props.searchParams);
  const currentTab = tab || "ride";
  const rsp = use(getAllVehicleCategoriesApi());

  return (
    <main className="container py-8">
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
        <BookingInfo />

        {!rsp.ok ? (
          <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
            <ErrorUI
              code={rsp.body.code}
              message={rsp.body.message}
              description={rsp.body.description}
            />
          </div>
        ) : (
          <AdditionalInfo
            currentTab={currentTab}
            vehicleCategories={rsp.body.results}
          />
        )}
      </section>
    </main>
  );
}
