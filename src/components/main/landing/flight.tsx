"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import { VehiclesSchema } from "@/types/translation";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function Flight() {
  const { t } = useTranslation();
  const data = getI18nData<VehiclesSchema>(t, "landing_page", "ov_2.s");

  const flightCars = [
    { name: data?.v_01, value: "Economy" },
    { name: data?.v_02, value: "Comfort" },
    { name: data?.v_03, value: "Business" },
    { name: data?.v_04, value: "Premium" },
    { name: data?.v_05, value: "VIP" },
    { name: data?.v_06, value: "SUV" },
    { name: data?.v_07, value: "Van" },
    { name: data?.v_08, value: "Minibus" },
    { name: data?.v_09, value: "Bus" },
    { name: data?.v_10, value: "Delivery" },
  ];

  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="col-center gap-8">
          <h2 className="text-center text-4xl font-bold lg:text-5xl">
            {data?.t_01}
          </h2>
          <div className="mt-5 grid w-full grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
            {flightCars.map((car, idx) => (
              <div key={idx} className="col-center w-full gap-2">
                <Image
                  src={`/images/cars/${car.value.toLocaleLowerCase()}.png`}
                  alt="car image"
                  width={158}
                  height={53}
                  className="object-contain"
                />
                <h4 className="text-Grey-900 text-center text-lg font-normal md:text-xl">
                  {car.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
