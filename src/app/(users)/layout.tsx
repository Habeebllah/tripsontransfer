import Footer from "@/components/main/footer/footer";
import Header from "@/components/main/header/header";
import { BookingProvider } from "@/context/booking-context";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <BookingProvider>
        <Header />
        {children}
        <Footer />
      </BookingProvider>
  );
}
