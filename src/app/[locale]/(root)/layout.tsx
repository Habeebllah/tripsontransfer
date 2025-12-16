import Footer from "@/components/main/footer/footer";
import Header from "@/components/main/header/header";
import CookiesWidget from "@/components/ui/widgets/cookies-widget";
import BookingWrapper from "@/providers/booking-wrapper";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BookingWrapper>
      <Header />
      {children}
      <CookiesWidget />
      <Footer />
    </BookingWrapper>
  );
}
