"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import { PrivacyPolicySection } from "@/types/translation";
import { useTranslation } from "react-i18next";

export default function PrivacyPolicyWrapper() {
  const { t } = useTranslation();
  const p = getI18nData<PrivacyPolicySection>(t, "privacy_policy_v1", "s");

  if (!p) return null;
  const { sections: s } = p;

  return (
    <main>
      <section className="w-full py-16">
        <div className="col-start container gap-6">
          <header className="col-start gap-2">
            <h1 className="text-Grey-900 text-3xl font-bold md:text-4xl lg:text-5xl">
              {p.header.v1}
            </h1>
            <h5 className="text-base font-bold">{p.header.v2}</h5>
          </header>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s1.v1}</h3>
            <p className="text-sm md:text-base">{s.s1.v2}</p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s2.v1}</h3>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s2.v2.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* s3 now maps safely using the GenericItem v1/v2 pattern */}
          <div className="col-start gap-4">
            <h3 className="text-lg font-bold">{s.s3.v1}</h3>
            {s.s3.v2.map((sub, i) => (
              <div key={i} className="col-start gap-2">
                <p className="text-sm font-semibold md:text-base">{sub.v1}</p>
                <ul className="ml-4 list-inside list-disc text-sm md:text-base">
                  {sub.v2.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s4.v1}</h3>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s4.v2.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s5.v1}</h3>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s5.v2.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s6.v1}</h3>
            <p className="text-sm md:text-base">{s.s6.v2}</p>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s6.v3.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <p className="text-sm font-semibold md:text-base">{s.s6.v4}</p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s7.v1}</h3>
            <p className="text-sm md:text-base">{s.s7.v2}</p>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s7.v3.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s8.v1}</h3>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s8.v2.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s9.v1}</h3>
            <p className="text-sm md:text-base">{s.s9.v2}</p>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s9.v3.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base">{s.s9.v4}</p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s10.v1}</h3>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s10.v2.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base">{s.s10.v3}</p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s11.v1}</h3>
            <p className="text-sm md:text-base">{s.s11.v2}</p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s12.v1}</h3>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s12.v2.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s13.v1}</h3>
            <p className="text-sm md:text-base">{s.s13.v2}</p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s14.v1}</h3>
            <p className="text-sm md:text-base">{s.s14.v2}</p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s15.v1}</h3>
            <p className="text-sm md:text-base">{s.s15.v2}</p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{s.s16.v1}</h3>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              {s.s16.v2.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
