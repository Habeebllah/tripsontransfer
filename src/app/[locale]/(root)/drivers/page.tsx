import Testimony from "@/components/main/landing/testimony";
import { Metadata } from "next";
import DriversHero from "@/components/main/landing/drivers/drivers-hero";
import Disclaimer from "@/components/main/landing/disclaimer";
import DriverWhy from "@/components/main/landing/drivers/driver_why";

export const metadata: Metadata = {
  title: "For Drivers",
};

export default function page() {
  return (
    <main>
      <DriversHero />
      <DriverWhy />
      <Testimony />
      <Disclaimer />
    </main>
  );
}
