import AdditionalInfo from "@/components/main/users/my-orders/additional-info";
import BookingInfo from "@/components/main/users/my-orders/booking-info";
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
  const data = use(getAllVehicleCategoriesApi());
  console.log("🚀 ~ Page ~ data:", data);

  return (
    <main className="container py-8">
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
        <BookingInfo />

        <AdditionalInfo currentTab={currentTab} />
      </section>
    </main>
  );
}
