"use client";

import { TFunction } from "i18next";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { useTranslation } from "react-i18next";

const userCategories = (t: TFunction) => [
  {
    title: t("carrier_title"),
    desc: t("carrier_desc"),
    source: "/images/users/1.png",
  },
  {
    title: t("driver_title"),
    desc: t("driver_desc"),
    source: "/images/users/2.png",
  },
  {
    title: t("passenger_title"),
    desc: t("passenger_desc"),
    source: "/images/users/3.png",
  },
  {
    title: t("agent_title"),
    desc: t("agent_desc"),
    source: "/images/users/4.png",
  },
];

export default function UsersSection() {
  const { t } = useTranslation();
  const users = userCategories(t);

  return (
    <section className="bg-Aqua-300 py-12 text-white md:pt-20">
      <div className="col-center">
        <h2 className="mb-8 max-w-[305px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
          {t("our_users_title")}
        </h2>
      </div>

      <Marquee
        speed={80}
        pauseOnHover
        gradient={false}
        className="pb-20 mt-5"
      >
        {users.map((cat, idx) => (
          <div
            key={idx}
            className="border-Secondary-Neutral mx-6 flex min-w-[320px] items-start justify-between rounded-2xl border bg-[#21c462] p-2 lg:min-w-[900px]"
          >
            <div className="col-start w-full max-w-[550px] gap-5 p-3 sm:p-4">
              <h2 className="text-2xl font-semibold text-white md:text-3xl xl:text-4xl">
                {cat.title}
              </h2>
              <p
                className="text-white text-base font-normal whitespace-normal lg:text-lg"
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
