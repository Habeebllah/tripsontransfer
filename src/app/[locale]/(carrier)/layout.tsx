import Sidebar from "@/components/main/carriers/sidebar/sidebar";
import Header from "@/components/main/header/header";
import SidebarProvider from "@/context/sidebar-context";

export default function CarrierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Header />
      <main className="bg-Grey-10 text-grey-900 grid lg:h-screen lg:grid-cols-[320px_1fr]">
        <Sidebar />
        <section className="h-full w-full flex-1 overflow-y-auto">
          {children}
        </section>
      </main>
    </SidebarProvider>
  );
}
