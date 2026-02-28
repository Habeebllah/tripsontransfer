import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter, useSearchParams } from "next/navigation";

export default function InfoModal() {
  const coreServices = [
    {
      key: "airport_transfer",
      title: "Airport Transfer",
      description:
        "GetTranzport.com provides seamless airport transportation across the world. Our service ensures smooth, stress-free movement between airports and destinations with real-time flight monitoring, experienced drivers, and fully transparent pricing.",
      features: [
        "Real-time flight tracking",
        "On-time pickup and drop-off",
        "Professional, airport-trained drivers",
        "Upfront pricing with no hidden fees",
        "Suitable for international travelers.",
      ],
    },
    {
      key: "vip_transfer",
      title: "VIP Transfer",
      description:
        "Our VIP Transfer service offers premium, private, and luxury mobility for executives, celebrities, diplomats, and high-profile individuals.",
      features: [
        "Luxury vehicles (Premium sedans, SUVs, executive cars)",
        "Discreet, professional drivers",
        "Priority handling and swift movement",
        "Comfortable and secure travel",
        "Ideal for corporate events, business travel, and high-status guests.",
      ],
    },
    {
      key: "long_distance_ride_hire",
      title: "Long-Distance Ride-Hire",
      description:
        "Designed for intercity, interstate, and cross-country travel. Passengers choose from multiple driver offers, allowing personalized comfort and transparent long-distance pricing.",
      features: [
        "Transparent driver-submitted fares",
        "Comfortable vehicles suitable for long trips",
        "Freedom to choose preferred driver and price",
        "Ideal for business, relocation, or personal long-distance journeys.",
      ],
    },
    {
      key: "city_to_city_ride_hire",
      title: "City-to-City Ride-Hire",
      description:
        "Reliable transportation between cities within the same country. This service gives passengers flexibility, comfort, and full control over travel schedule—unlike fixed bus or flight times.",
      features: [
        "Work and business travel",
        "Visiting family or friends",
        "Medical appointments",
        "Shopping trips.",
      ],
    },
    {
      key: "airport_pickup_dropoff",
      title: "Airport Pick-Up & Drop-Off",
      description:
        "Door-to-door airport mobility service guaranteeing timely arrival and ease of movement. Drivers pick passengers from any location and drop them directly at their departure terminal.",
      features: [
        "Immediate pickup from home, hotel, or office",
        "Direct terminal drop-off",
        "Real-time driver tracking",
        "Multiple vehicle options for individuals and groups.",
      ],
    },
    {
      key: "passenger_transfer",
      title: "Passenger Transfer",
      description:
        "Our general passenger mobility service for everyday transport needs or special private trips. Highly flexible and suitable for short, medium, or long-distance travel.",
      features: [
        "Vetted professional drivers",
        "Multiple vehicle categories",
        "Safe and reliable point-to-point travel",
        "Ideal for personal, family, or corporate use",
      ],
    },
    {
      key: "item_delivery",
      title: "Item Delivery",
      description:
        "Secure transportation of parcels, documents, fragile goods, personal items, and business materials. Suitable for both short and long-distance delivery.",
      features: [
        "Secure and safe handling",
        "Real-time tracking",
        "Fast door-to-door delivery",
        "Ideal for urgent or same-day transport",
      ],
    },
    {
      key: "bus_rental",
      title: "Bus Rental",
      description:
        "Large-capacity transportation service for events, tours, schools, weddings, and corporate gatherings. Available in multiple seating capacities depending on region.",
      features: [
        "Tourist groups",
        "Event attendees",
        "Corporate teams",
        "School outings",
        "Large families",
      ],
    },
  ];

  const searchParams = useSearchParams();
  const query = searchParams.get("query");
  const { back } = useRouter();
  const selectedService = coreServices.find((service) => service.key === query);

  return (
    <Dialog
      open={!!selectedService}
      onOpenChange={() => {
        back();
      }}
    >
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0!"
      >
        <DialogHeader className="border-Grey-100 border-b p-5">
          <DialogTitle className="text-Grey-900 text-start! text-base font-semibold md:text-lg">
            {selectedService?.title}
          </DialogTitle>
        </DialogHeader>
        <div className="flex w-full flex-col items-start gap-6 px-5 pt-2 pb-8">
          <div className="flex flex-col items-start gap-4">
            <p className="text-Grey-900 text-base font-normal">
              {selectedService?.description}
            </p>
            {selectedService?.features && (
              <ul className="text-Grey-900 flex flex-col items-start gap-1 text-sm font-normal">
                {selectedService.features.map((feature, index) => (
                  <li key={index}>- {feature}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
