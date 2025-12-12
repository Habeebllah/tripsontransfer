"use client";
import { TFunction } from "i18next";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const whatWeOfferData = (t: TFunction) => [
  {
    title: t("what_we_offer_title_1"),
    desc: t("what_we_offer_desc_1"),
  },
  {
    title: t("what_we_offer_title_2"),
    desc: t("what_we_offer_desc_2"),
  },
  {
    title: t("what_we_offer_title_3"),
    desc: t("what_we_offer_desc_3"),
  },
  {
    title: t("what_we_offer_title_4"),
    desc: t("what_we_offer_desc_4"),
  },
  {
    title: t("what_we_offer_title_5"),
    desc: t("what_we_offer_desc_5"),
  },
  {
    title: t("what_we_offer_title_6"),
    desc: t("what_we_offer_desc_6"),
  },
  {
    title: t("what_we_offer_title_7"),
    desc: t("what_we_offer_desc_7"),
  },
  {
    title: t("what_we_offer_title_8"),
    desc: t("what_we_offer_desc_8"),
  },
];

const otherOfferData = (t: TFunction) => [
  {
    title: t("other_offer_title_1"),
    offers: [
      t("other_offer_desc_1_1"),
      t("other_offer_desc_1_2"),
      t("other_offer_desc_1_3"),
      t("other_offer_desc_1_4"),
      t("other_offer_desc_1_5"),
      t("other_offer_desc_1_6"),
      t("other_offer_desc_1_7"),
    ],
    desc: "",
  },
  {
    title: t("other_offer_title_2"),
    offers: [
      t("other_offer_desc_2_1"),
      t("other_offer_desc_2_2"),
      t("other_offer_desc_2_3"),
      t("other_offer_desc_2_4"),
      // t("other_offer_desc_2_5"),
      // t("other_offer_desc_2_6"),
      // t("other_offer_desc_2_7"),
      // t("other_offer_desc_2_8"),
      // t("other_offer_desc_2_9"),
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
  const { t } = useTranslation();
  const whatWeOfferLists = whatWeOfferData(t);
  const otherOfferLists = otherOfferData(t);

  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="col-center gap-8">
          <h2 className="text-center text-4xl font-bold lg:text-5xl">
            {t("what_we_offer_title_text")}
          </h2>
          <div className="grid w-full grid-cols-2 items-start justify-start gap-5 md:grid-cols-4 md:gap-6">
            {whatWeOfferLists.map((offer, idx) => (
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
            {otherOfferLists.map((offer, idx) => (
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
