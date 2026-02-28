"use client";

import Image from "next/image";

export default function AboutUsHero() {
  return (
    <section className="bg-Secondary-900 text-white">
      <div className="container py-12 md:py-14">
        <div className="grid grid-cols-1 items-start justify-start gap-6 md:grid-cols-2 md:justify-between md:gap-12">
          <div className="col-start gap-6">
            <h1 className="text-4xl font-semibold capitalize md:text-5xl lg:text-6xl xl:text-7xl">
              About us
            </h1>
            <p className="text-lg font-normal md:text-xl">
              GetTranzport.com is a world-wide long-distance ride-hiring and
              intercity mobility platform created to transform the global
              transportation landscape. Registered on August 20, 2024,
              GetTranzport.com was founded by Mr. Adewale Raheem with a clear
              mission to end the era of transportation companies dictating
              unfair fare prices to passengers.
              <br />
              <br />
              The platform introduces a revolutionary model where professional
              drivers set their own fare prices, and passengers instantly
              receive multiple quotes to choose from. This transparent pricing
              method is known as a private-sector-driven marketplace, where
              GetTranzport.com acts purely as an intermediary, ensuring fairness
              and balance without interfering in fare decisions.
            </p>
          </div>
          <div className="w-full">
            <Image
              src="/images/about.png"
              alt="about image"
              width={600}
              height={400}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
