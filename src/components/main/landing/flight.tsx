"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function Flight() {
  const { t } = useTranslation();

  const flightCars = [
    { name: t("flight_car_1"), value: "Economy" },
    { name: t("flight_car_2"), value: "Comfort" },
    { name: t("flight_car_3"), value: "Business" },
    { name: t("flight_car_4"), value: "Premium" },
    { name: t("flight_car_5"), value: "VIP" },
    { name: t("flight_car_6"), value: "SUV" },
    { name: t("flight_car_7"), value: "Van" },
    { name: t("flight_car_8"), value: "Minibus" },
    { name: t("flight_car_9"), value: "Bus" },
    { name: t("flight_car_10"), value: "Delivery" },
  ];

  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="col-center gap-8">
          <h2 className="text-center text-4xl font-bold lg:text-5xl">
            {t("flight_title")}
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
