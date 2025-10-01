import AuthModal from "@/components/auth/auth-modal";
import Footer from "@/components/main/footer/footer";
import Header from "@/components/main/header/header";
import { Suspense } from "react";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
      <Suspense>
        <AuthModal />
      </Suspense>
      <Footer />
    </>
  );
}
