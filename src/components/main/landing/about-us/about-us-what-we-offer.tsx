"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import { AboutUsSchema } from "@/types/translation";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function AboutUsWhatWeOffer() {
  const { t } = useTranslation();
  const td = getI18nData<AboutUsSchema>(t, "about", "ab_01.s");
  const whatWeOfferLists = td?.wo ?? [];
  const otherOfferLists = td?.oo ?? [];

  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="col-center gap-8">
          <h2 className="text-center text-4xl font-bold lg:text-5xl">
            {td?.w_h1}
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
          <div className="mt-6 grid grid-cols-1 items-start justify-start gap-5 md:grid-cols-2">
            {otherOfferLists.map((offer, idx) => (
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
                  <p className="text-Grey-400 text-sm font-normal group-hover:text-white md:text-base">
                    {offer.d}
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
