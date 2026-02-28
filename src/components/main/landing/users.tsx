"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

const USERS = [
  {
    title: "As Carrier",
    desc: "A GetTranzport carrier is an independent transportation company or driver who partners with the GetTranzport.com online marketplace to offer their services for private transfers, long-distance trips, airport pick-up & drop-off services, and chauffeured rides. GetTranzport acts as an intermediary, connecting passengers with these carriers who provide a range of vehicles, from economy to premium classes of vehicles, and set their own prices. Passengers can view each carrier's profiles, driver's vehicle's photo, and driver's ratings before booking to find a suitable and safe ride according to his/her budget.",
    source: "/images/users/1.png",
  },
  {
    title: "As Driver",
    desc: "A GetTranzport driver is an independent contractor who uses the GetTranzport app to find and complete Passenger's transport requests, which are booked instantly or in advance. <br> Drivers can register through the app or website to receive ride requests, bid on them, and choose which ones to accept to maximize earnings on weekly basis. Drivers are responsible for their own vehicle maintenance and must adhere to GetTranzport's safety guidelines on professionalism and compliance to maintain their rating and avoid penalties.",
    source: "/images/users/2.png",
  },
  {
    title: "As Passenger",
    desc: "A GetTranzport passenger is a customer who uses the GetTranzport.com online marketplace to book private transfers, long-distance trips, airport pick-up & drop-off services, chauffeur-driven rides. <br> These passengers can book various services, such as airport transfers, city rides, or longer intercity journeys, and can view vehicle details, photos, and driver ratings before booking. The platform also allows for features like live location sharing & messaging with the driver and customer support.",
    source: "/images/users/3.png",
  },
  {
    title: "As Business Agent",
    desc: "A GetTranzport business agent is a term that can refer to a driver or transportation company that is partnered with GetTranzport.com, a global online marketplace for passenger trip transfers and chauffeured car rentals. <br> These agents act as the service providers, connecting with passengers through the platform to offer their vehicles and services for airport transfers, hourly car rentals, and other transportation needs. The platform connects them with passengers who can then book rides at competitive prices.",
    source: "/images/users/4.png",
  },
];

export default function UsersSection() {
  return (
    <section className="bg-Aqua-300 py-12 text-white md:pt-20">
      <div className="col-center">
        <h2 className="mb-8 max-w-76.25 text-center text-3xl font-bold md:text-4xl lg:text-5xl">
          Who uses GetTranzport
        </h2>
      </div>

      <Marquee speed={80} pauseOnHover gradient={false} className="mt-5 pb-20">
        {USERS.map((cat, idx) => (
          <div
            key={idx}
            className="border-Secondary-Neutral mx-6 flex min-w-[320px] items-start justify-between rounded-2xl border bg-[#21c462] p-2 lg:min-w-225"
          >
            <div className="col-start w-full max-w-137.5 gap-5 p-3 sm:p-4">
              <h2 className="text-2xl font-semibold text-white md:text-3xl xl:text-4xl">
                {cat.title}
              </h2>
              <p
                className="text-base font-normal whitespace-normal text-white lg:text-lg"
                dangerouslySetInnerHTML={{ __html: cat.desc }}
              />
            </div>

            <Image
              src={cat.source}
              alt="category image"
              width={318}
              height={400}
              priority
              className="hidden lg:inline-block"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
