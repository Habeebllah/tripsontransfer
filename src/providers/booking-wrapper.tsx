import { BookingProvider } from "@/context/booking-context";

export default function BookingWrapper({
  children,
  vehicleCategories,
}: {
  children: React.ReactNode;
  vehicleCategories?: VehicleCateoryResponse;
}) {
  return (
    <BookingProvider vehicleCategories={vehicleCategories}>
      {children}
    </BookingProvider>
  );
}
