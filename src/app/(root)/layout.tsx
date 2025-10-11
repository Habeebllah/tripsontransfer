import AuthModal from "@/components/auth/auth-modal";
import Footer from "@/components/main/footer/footer";
import Header from "@/components/main/header/header";
import { Suspense } from "react";
import { ApplicationProvider } from "@/context/application-context";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ApplicationProvider>
      <Header />
      {children}
      <Suspense>
        <AuthModal />
      </Suspense>
      <Footer />
    </ApplicationProvider>
  );
}
