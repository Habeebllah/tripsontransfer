import Footer from "@/components/main/footer/footer";
import Header from "@/components/main/header/header";
import BookingWrapper from "@/providers/booking-wrapper";
import { getAllVehicleCategoriesApi } from "@/services/apis/ride.api";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BookingWrapper>
      <Header />
      {children}
      <Footer />
    </BookingWrapper>
  );
}
