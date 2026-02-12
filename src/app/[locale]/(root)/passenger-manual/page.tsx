import PassengerManualWrapper from "@/components/main/others/passenger-manual-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Passenger Manual – GetTranzport Passenger Web & Mobile Apps",
  description:
    "Detailed operational tutorial for GetTranzport passengers: login, booking rides, driver offers, payment, communication, ride lifecycle, and more.",
};

// const moduleAnchors = [
//   { id: "login", label: "Login & Account Access" },
//   { id: "create-request", label: "Create a Ride or Delivery Request" },
//   { id: "driver-offers", label: "Driver Offers & Selection" },
//   { id: "payment", label: "Payment & Ride Confirmation" },
//   { id: "communication", label: "Communication with Driver" },
//   { id: "ride-lifecycle", label: "Ride Lifecycle (Passenger View)" },
//   { id: "ratings", label: "Ratings & Reviews" },
//   { id: "payments-receipts", label: "Payments & Receipts" },
//   { id: "notifications", label: "Notifications" },
//   { id: "profile", label: "Profile & Settings" },
// ] as const;

export default function PassengerManualPage() {
  return (
    <PassengerManualWrapper/>
  );
}
