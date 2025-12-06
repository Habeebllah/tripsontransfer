import { CarrierProvider } from "@/context/carrier-context";

export default function CarrierWrapper({
  children,
  vehicles,
}: {
  children: React.ReactNode;
  vehicles?: CarrierBrowseVehicleResponse;
}) {
  return <CarrierProvider vehicles={vehicles}>{children}</CarrierProvider>;
}
