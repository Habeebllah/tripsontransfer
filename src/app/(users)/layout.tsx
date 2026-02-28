import MobileMenu from "@/components/main/carriers/sidebar/mobile-menu";
import Sidebar from "@/components/main/carriers/sidebar/sidebar";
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
          <main className="bg-Grey-10 text-grey-900 grid flex-1 grid-cols-1 lg:grid-cols-[320px_1fr] lg:overflow-hidden">
            <Sidebar type="passenger" />
            <section className="h-full w-full flex-1 overflow-y-auto pb-20">
              {children}
            </section>
          </main>
        </main>
        <MobileMenu type="passenger" />
      </BookingProvider>
    </SidebarProvider>
  );
}
