import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getI18nData } from "@/helpers/i18n-helper";
import { ServicesContentSchema } from "@/types/translation";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function InfoModal() {
  const { t } = useTranslation();
  const td = getI18nData<ServicesContentSchema>(t, "others", "i_n0.s");

  const coreServices = [
    {
      key: "airport_transfer",
      title: td?.t_0,
      description: td?.td_0,
      features: td?.td_f0 ?? [],
    },
    {
      key: "vip_transfer",
      title: td?.t_1,
      description: td?.td_1,
      features: td?.td_f1 ?? [],
    },
    {
      key: "long_distance_ride_hire",
      title: td?.t_2,
      description: td?.td_2,
      features: td?.td_f2 ?? [],
    },
    {
      key: "city_to_city_ride_hire",
      title: td?.t_3,
      description: td?.td_3,
      features: td?.td_f3 ?? [],
    },
    {
      key: "airport_pickup_dropoff",
      title: td?.t_4,
      description: td?.td_4,
      features: td?.td_f4 ?? [],
    },
    {
      key: "passenger_transfer",
      title: td?.t_5,
      description: td?.td_5,
      features: td?.td_f5 ?? [],
    },
    {
      key: "item_delivery",
      title: td?.t_6,
      description: td?.td_6,
      features: td?.td_f6 ?? [],
    },
    {
      key: "bus_rental",
      title: td?.t_7,
      description: td?.td_7,
      features: td?.td_f7 ?? [],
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
