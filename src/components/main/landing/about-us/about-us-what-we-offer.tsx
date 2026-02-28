"use client";

import Image from "next/image";

const WHAT_WE_OFFER = [
  {
    t: "Instant-Response Ride-Hiring",
    d: "Immediate driver offers for urgent trips.",
  },
  {
    t: "Multiple Fare Quotes",
    d: "Passengers choose the best price offered by drivers.",
  },
  {
    t: "Worldwide Operations",
    d: "Available in all cities, languages, and currencies.",
  },
  {
    t: "Long-Distance & Intercity Rides",
    d: "City-to-city and cross-regional travel.",
  },
  { t: "Airport Transfers", d: "Reliable pickup and drop-off worldwide." },
  {
    t: "Chauffeur & Executive Services",
    d: "Corporate-level and VIP transportation.",
  },
  { t: "Shared Rides", d: "Cost-effective options through ride-sharing." },
  { t: "Delivery & Light Cargo Transport", d: "For approved goods." },
];

const OTHER_OFFERS = [
  {
    t: "Core values",
    l: [
      "Transparency",
      "Fairness",
      "Innovation",
      "Global Access",
      "Safety",
      "Professionalism",
      "Empowerment",
    ],
  },
  {
    t: "Who we serve",
    l: [
      "Long-distance travelers",
      "Intercity commuters",
      "Students",
      "Business professionals",
      "Families",
      "Tourists",
      "Budget-conscious riders",
      "Emergency travelers",
      "Drivers seeking fair earning opportunities",
    ],
  },
  {
    t: "Global advantage",
    d: "GetTranzport.com operates in all cities of every country, supports every major global language, and transacts in all currencies. This makes the platform universally accessible and adaptable to passengers and drivers around the world.",
  },
  {
    t: "A NEW ERA OF LONG-DISTANCE MOBILITY",
    d: "GetTranzport.com is redefining transportation with fairness, innovation, and customer choice at its core. Your journey, your driver, your price — worldwide.",
  },
];

export default function AboutUsWhatWeOffer() {
  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="col-center gap-8">
          <h2 className="text-center text-4xl font-bold lg:text-5xl">
            What we offer
          </h2>

          {/* Main Offers Grid */}
          <div className="grid w-full grid-cols-2 items-start justify-start gap-5 md:grid-cols-4 md:gap-6">
            {WHAT_WE_OFFER.map((offer, idx) => (
              <div className="col-start w-full gap-4" key={idx}>
                <Image
                  src={`/svgs/about/offer-${idx + 1}.svg`}
                  alt="icons"
                  width={80}
                  height={80}
                  className="size-14! md:size-20"
                />
                <div className="col-start gap-1">
                  <h3 className="text-lg font-bold sm:max-w-62.5 sm:text-xl md:text-2xl">
                    {offer.t}
                  </h3>
                  <p className="text-base font-normal sm:text-lg md:text-xl">
                    {offer.d}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Secondary Offers / Values Grid */}
          <div className="mt-6 grid grid-cols-1 items-start justify-start gap-5 md:grid-cols-2">
            {OTHER_OFFERS.map((offer, idx) => (
              <div
                key={idx}
                className="group col-start border-Grey-100 size-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 hover:bg-[#11C35A] hover:text-white md:px-6"
              >
                <Image
                  src={
                    idx === 3
                      ? "/svgs/airport-1.svg"
                      : `/svgs/about/more/${idx + 1}.svg`
                  }
                  alt="more offer icon"
                  width={80}
                  height={80}
                />
                <div className="col-start gap-2">
                  <h3 className="text-xl font-semibold md:text-lg">
                    {offer.t}
                  </h3>
                  {offer.l && offer.l.length > 0 && (
                    <ul className="col-start list-disc gap-2 pl-4 md:pl-6">
                      {offer.l.map((info, i) => (
                        <li
                          key={i}
                          className="text-sm font-normal md:text-base"
                        >
                          {info}
                        </li>
                      ))}
                    </ul>
                  )}
                  {offer.d && (
                    <p className="text-Grey-400 text-sm font-normal group-hover:text-white md:text-base">
                      {offer.d}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
