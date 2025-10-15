import BookingInfo from "@/components/main/users/my-orders/booking-info";
import AvailableOffers from "@/components/main/users/offers/available-offers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Available Offerings",
};

export default function page() {
  return (
    <main className="container py-8">
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[880px_1fr]">
        <AvailableOffers />
        <BookingInfo />
      </section>
    </main>
  );
}
