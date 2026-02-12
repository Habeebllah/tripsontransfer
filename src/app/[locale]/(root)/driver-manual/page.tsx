import DriverManualWrapper from "@/components/main/others/driver-manual-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Driver Manual – GetTranzport Driver Web & Mobile Apps",
  description:
    "Detailed operational tutorial for GetTranzport drivers: login, requests, ride lifecycle, earnings, vehicle setup, documents, and more.",
};

export default function DriverManualPage() {
  return <DriverManualWrapper />;
}
