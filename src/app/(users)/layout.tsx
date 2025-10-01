import Footer from "@/components/main/footer/footer";
import Header from "@/components/main/header/header";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
