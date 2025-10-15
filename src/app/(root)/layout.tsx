import Footer from "@/components/main/footer/footer";
import Header from "@/components/main/header/header";
import { ApplicationProvider } from "@/context/application-context";
import { BookingProvider } from "@/context/booking-context";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ApplicationProvider>
      <BookingProvider>
        <Header />
        {children}
        <Footer />
      </BookingProvider>
    </ApplicationProvider>
  );
}
