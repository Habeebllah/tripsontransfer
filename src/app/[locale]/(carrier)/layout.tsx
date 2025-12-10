import NewRequestOfferAction from "@/components/main/carriers/request/actions/new-request-offer-action";
import MobileMenu from "@/components/main/carriers/sidebar/mobile-menu";
import Sidebar from "@/components/main/carriers/sidebar/sidebar";
import Header from "@/components/main/header/header";
import SidebarProvider from "@/context/sidebar-context";
import CarrierWrapper from "@/providers/carrier-wrapper";
import { getAllVehiclesApi, getVehicleDriverApi } from "@/services/apis/carrier.api";

export default async function CarrierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [vehicles, drivers] = await Promise.all([
    getAllVehiclesApi(),
    getVehicleDriverApi(), 
  ]);

  return (
    <SidebarProvider>
      <main className="flex flex-col lg:h-screen">
        <Header />
        <main className="bg-Grey-10 text-grey-900 grid flex-1 grid-cols-1 lg:grid-cols-[320px_1fr] lg:overflow-hidden">
          <Sidebar />
          <section className="h-full w-full flex-1 overflow-y-auto">
            <CarrierWrapper
              vehicles={vehicles.ok ? vehicles.body : undefined}
              drivers={drivers.ok ? drivers.body : undefined}
            >
              {children}
            </CarrierWrapper>
          </section>
        </main>
        <MobileMenu />
      </main>
      <NewRequestOfferAction />
    </SidebarProvider>
  );
}
