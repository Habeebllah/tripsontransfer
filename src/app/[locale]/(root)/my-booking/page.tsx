import AdditionalInfo from "@/components/main/users/my-orders/additional-info";
import BookingInfo from "@/components/main/users/my-orders/booking-info";
import { getUser } from "@/services/sessions";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Booking",
};

export default async function page() {
  const user = await getUser();

  return (
    <main className="container py-8">
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
        <BookingInfo />

        <AdditionalInfo user={user} />
      </section>
    </main>
  );
}
