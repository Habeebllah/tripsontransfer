"use client";

import Image from "next/image";

export default function Flight() {
  const flightCars = [
    { name: "Economy", value: "Economy" },
    { name: "Comfort", value: "Comfort" },
    { name: "Business", value: "Business" },
    { name: "Premium", value: "Premium" },
    { name: "VIP", value: "VIP" },
    { name: "SUV", value: "SUV" },
    { name: "Van", value: "Van" },
    { name: "Minibus", value: "Minibus" },
    { name: "Bus", value: "Bus" },
    { name: "Delivery", value: "Delivery" },
  ];

  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="col-center gap-8">
          <h2 className="text-center text-4xl font-bold lg:text-5xl">
            Our fleet of vehicle types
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
