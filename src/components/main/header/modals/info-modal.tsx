import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function InfoModal() {
  const { t } = useTranslation();

  const coreServices = [
    {
      key: "airport_transfer",
      title: t("link_airport_transfer"),
      description: t("airport_transfer_desc"),
      features: [
        t("airport_transfer_feature_1"),
        t("airport_transfer_feature_2"),
        t("airport_transfer_feature_3"),
        t("airport_transfer_feature_4"),
        t("airport_transfer_feature_5"),
      ],
    },
    {
      key: "vip_transfer",
      title: t("link_vip_transfer"),
      description: t("vip_transfer_desc"),
      features: [
        t("vip_transfer_feature_1"),
        t("vip_transfer_feature_2"),
        t("vip_transfer_feature_3"),
        t("vip_transfer_feature_4"),
        t("vip_transfer_feature_5"),
      ],
    },
    {
      key: "long_distance_ride_hire",
      title: t("footer_long_distance_ride_hire_text"),
      description: t("long_distance_ride_hire_desc"),
      features: [
        t("long_distance_ride_hire_feature_1"),
        t("long_distance_ride_hire_feature_2"),
        t("long_distance_ride_hire_feature_3"),
        t("long_distance_ride_hire_feature_4"),
      ],
    },
    {
      key: "city_to_city_ride_hire",
      title: t("footer_city_to_city_ride_hire_text"),
      description: t("city_to_city_ride_hire_desc"),
      features: [
        t("city_to_city_ride_hire_feature_1"),
        t("city_to_city_ride_hire_feature_2"),
        t("city_to_city_ride_hire_feature_3"),
        t("city_to_city_ride_hire_feature_4"),
      ],
    },
    {
      key: "airport_pickup_dropoff",
      title: t("footer_airport_pickup_dropoff_text"),
      description: t("airport_pickup_dropoff_desc"),
      features: [
        t("airport_pickup_dropoff_feature_1"),
        t("airport_pickup_dropoff_feature_2"),
        t("airport_pickup_dropoff_feature_3"),
        t("airport_pickup_dropoff_feature_4"),
      ],
    },
    {
      key: "passenger_transfer",
      title: t("footer_passenger_transfer_text"),
      description: t("passenger_transfer_desc"),
      features: [
        t("passenger_transfer_feature_1"),
        t("passenger_transfer_feature_2"),
        t("passenger_transfer_feature_3"),
        t("passenger_transfer_feature_4"),
      ],
    },
    {
      key: "item_delivery",
      title: t("footer_item_delivery_text"),
      description: t("item_delivery_desc"),
      features: [
        t("item_delivery_feature_1"),
        t("item_delivery_feature_2"),
        t("item_delivery_feature_3"),
        t("item_delivery_feature_4"),
      ],
    },
    {
      key: "bus_rental",
      title: t("link_bus_rental"),
      description: t("bus_rental_desc"),
      features: [
        t("bus_rental_feature_1"),
        t("bus_rental_feature_2"),
        t("bus_rental_feature_3"),
        t("bus_rental_feature_4"),
        t("bus_rental_feature_5"),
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
        <div className="col-start w-full gap-6 px-5 pt-2 pb-8">
          <div className="col-start gap-4">
            <p className="text-Grey-900 text-base font-normal">
              {selectedService?.description}
            </p>
            {selectedService?.features && (
              <ul className="col-start text-Grey-900 gap-1 text-sm font-normal">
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
