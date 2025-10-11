import Footer from "@/components/main/footer/footer";
import Header from "@/components/main/header/header";
import { ApplicationProvider } from "@/context/application-context";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ApplicationProvider>
      <Header />
      {children}
      <Footer />
    </ApplicationProvider>
  );
}
