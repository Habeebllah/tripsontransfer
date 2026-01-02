import MobileMenu from "@/components/main/carriers/sidebar/mobile-menu";
import Header from "@/components/main/header/header";
import { BookingProvider } from "@/context/booking-context";
import SidebarProvider from "@/context/sidebar-context";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <BookingProvider>
        <main className="flex flex-col lg:h-screen">
          <Header />
          <main className="bg-Grey-10 text-grey-900 grid flex-1 grid-cols-1 lg:overflow-hidden pb-20">
            {/* <Sidebar type="passenger" /> */}
            <section className="h-full w-full flex-1 overflow-y-auto">
              {children}
            </section>
          </main>
        </main>
        <MobileMenu type="passenger" className="max-w-full" />
      </BookingProvider>
    </SidebarProvider>
  );
}
