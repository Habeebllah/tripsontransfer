"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import {
  ServiceAgreementData,
  ServiceAgreementSection,
} from "@/types/translation";
import { useTranslation } from "react-i18next";

export default function ServiceAgreementWrapper() {
  const { t } = useTranslation();

  // Fetch both parts using your helper
  const part1 = getI18nData<ServiceAgreementData>(
    t,
    "service_agreement_1",
    "s",
  );
  const part2 = getI18nData<ServiceAgreementData>(
    t,
    "service_agreement_2",
    "s",
  );

  if (!part1 || !part2) return null;

  // Combine sections into one list for sorting
  const allSections = { ...part1, ...part2 };

  const sectionKeys = Object.keys(allSections)
    .filter(
      (key): key is `s${number}` => key.startsWith("s") && key !== "header",
    )
    .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));

  const renderList = (items: string[] | string | undefined) => {
    if (!items) return null;
    if (typeof items === "string")
      return <p className="text-sm md:text-base">{items}</p>;
    return (
      <ul className="ml-4 list-inside list-disc text-sm md:text-base">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  };

  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          {/* Header comes from Part 1 */}
          <header className="col-start gap-2">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
              {part1.header?.v1}
            </h1>
            <h5 className="text-base font-bold">{part1.header?.v2}</h5>
          </header>

          {sectionKeys.map((key) => {
            const section = allSections[key] as ServiceAgreementSection;
            return (
              <div key={key} className="col-start gap-2">
                <h3 className="text-lg font-bold">{section.v1}</h3>
                {section.v2 && (
                  <p className="text-sm md:text-base">{section.v2}</p>
                )}
                {renderList(section.v3)}
                {section.v4 && (
                  <p className="mt-2 text-sm md:text-base">{section.v4}</p>
                )}
                {renderList(section.v5)}
                {section.v6 && (
                  <p className="mt-2 text-sm md:text-base">{section.v6}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
