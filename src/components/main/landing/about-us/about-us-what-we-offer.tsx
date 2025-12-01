import Image from "next/image";

const whatWeOfferData = [
  {
    title: "Instant-Response Ride-Hiring",
    desc: "Immediate driver offers for urgent trips.",
  },
  {
    title: "Multiple Fare Quotes",
    desc: "Passengers choose the best price offered by drivers.",
  },
  {
    title: "Worldwide Operations",
    desc: "Available in all cities, languages, and currencies.",
  },
  {
    title: "Long-Distance & Intercity Rides",
    desc: "City-to-city and cross-regional travel.",
  },
  {
    title: "Airport Transfers",
    desc: "Reliable pickup and drop-off worldwide.",
  },
  {
    title: "Chauffeur & Executive Services",
    desc: "Corporate-level and VIP transportation.",
  },
  {
    title: "Shared Rides",
    desc: "Cost-effective options through ride-sharing.",
  },
  {
    title: "Parcel & Light Cargo Transport",
    desc: "For approved goods.",
  },
];

const otherOfferData = [
  {
    title: "Core values",
    offers: [
      "Transparency",
      "Fairness",
      "Innovation",
      "Global Access",
      "Safety",
      "Professionalism",
      "Empowerment",
    ],
    desc: "",
  },
  {
    title: "Who we serve",
    offers: [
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

    desc: "",
  },
  {
    title: "Global advantage",
    offers: [],
    desc: "GetTranzport.com operates in all cities of every country, supports every major global language, and transacts in all currencies. This makes the platform universally accessible and adaptable to passengers and drivers around the world.",
  },
  {
    title: "A NEW ERA OF LONG-DISTANCE MOBILITY",
    offers: [],
    desc: "GetTranzport.com is redefining transportation with fairness, innovation, and customer choice at its core. Your journey, your driver, your price — worldwide.",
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
          <div className="grid w-full grid-cols-2 items-start justify-start gap-5 md:grid-cols-4 md:gap-6">
            {whatWeOfferData.map((offer, idx) => (
              <div className="col-start w-full gap-4" key={idx}>
                <Image
                  src={`/svgs/about/offer-${idx + 1}.svg`}
                  alt="icons"
                  width={80}
                  height={80}
                  className="size-14! md:size-20"
                />
                <div className="col-start gap-1">
                  <h3 className="text-lg font-bold sm:max-w-[250px] sm:text-xl md:text-2xl">
                    {offer.title}
                  </h3>
                  <p className="text-base font-normal sm:text-lg md:text-xl">
                    {offer.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 items-start justify-start gap-5 md:grid-cols-2">
            {otherOfferData.map((offer, idx) => (
              <div
                key={idx}
                className="group col-start border-Grey-100 w-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 hover:bg-[#11C35A] hover:text-white md:px-6"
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
                    {offer.title}
                  </h3>
                  {offer.offers.length > 0 && (
                    <ul className="col-start list-disc gap-2 pl-4 md:pl-6">
                      {offer.offers.map((info, i) => (
                        <li
                          key={i}
                          className="text-sm font-normal md:text-base"
                        >
                          {info}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="text-Grey-400 text-sm font-normal group-hover:text-white md:text-base">
                    {offer.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
