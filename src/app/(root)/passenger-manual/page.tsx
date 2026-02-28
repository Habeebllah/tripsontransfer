import PassengerManualWrapper from "@/components/main/others/passenger-manual-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Passenger Manual – GetTranzport Passenger Web & Mobile Apps",
  description:
    "Detailed operational tutorial for GetTranzport passengers: login, booking rides, driver offers, payment, communication, ride lifecycle, and more.",
};

export default function PassengerManualPage() {
  return <PassengerManualWrapper />;
}
