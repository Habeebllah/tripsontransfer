import { CarrierProvider } from "@/context/carrier-context";

export default function CarrierWrapper({
  children,
  vehicles,
  drivers
}: {
  children: React.ReactNode;
  vehicles?: CarrierBrowseVehicleResponse;
  drivers?: CarrierVehicleDriverResponse;
}) {
  return <CarrierProvider vehicles={vehicles} drivers={drivers}>{children}</CarrierProvider>;
}
