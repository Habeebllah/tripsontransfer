import BackButton from "@/components/ui/buttons/back-button";
import { Metadata } from "next";
import DestinationDirectionMap from "@/components/main/carriers/rides/destination-direction-map";

export const metadata: Metadata = {
  title: "Carrier - Ride Destination Direction",
};

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const placeholderPickupLocation = { lat: 40.7128, lng: -118.243683 }; // New York City, USA coordinates

  return (
    <section className="col-start relative h-dvh w-full bg-white pb-20 lg:pb-0">
      <nav className="border-Grey-100 mb-6 w-full border-b px-4 py-4 md:px-6">
        <BackButton className="rounded-full" />
      </nav>
      {id && (
        <div className="w-full px-4">
          <DestinationDirectionMap
            rideId={id}
            pickupLocation={placeholderPickupLocation}
          />
        </div>
      )}
    </section>
  );
}
