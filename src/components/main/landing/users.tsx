"use client";

import { getI18nData } from "@/helpers/i18n-helper";
import { UserSectionSchema } from "@/types/translation";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { useTranslation } from "react-i18next";

const userCategories = (t: UserSectionSchema) => [
  {
    title: t.u_01,
    desc: t.ud_01,
    source: "/images/users/1.png",
  },
  {
    title: t.u_02,
    desc: t.ud_02,
    source: "/images/users/2.png",
  },
  {
    title: t.u_03,
    desc: t.ud_03,
    source: "/images/users/3.png",
  },
  {
    title: t.u_04,
    desc: t.ud_04,
    source: "/images/users/4.png",
  },
];

export default function UsersSection() {
  const { t } = useTranslation();
  const data = getI18nData<UserSectionSchema>(
    t,
    "landing_page",
    "u_03.s",
  );
  const users = userCategories(data!);

  return (
    <section className="bg-Aqua-300 py-12 text-white md:pt-20">
      <div className="col-center">
        <h2 className="mb-8 max-w-76.25 text-center text-3xl font-bold md:text-4xl lg:text-5xl">
          {data?.h01}
        </h2>
      </div>

      <Marquee speed={80} pauseOnHover gradient={false} className="mt-5 pb-20">
        {users.map((cat, idx) => (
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
