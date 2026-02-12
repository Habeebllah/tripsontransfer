"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import { PolicyData, PolicySection } from "@/types/translation";
import { useTranslation } from "react-i18next";

export default function CancellationPolicyWrapper() {
  const { t } = useTranslation();

  const part1 = getI18nData<PolicyData>(t, "cancellation_1", "s");
  const part2 = getI18nData<PolicyData>(t, "cancellation_2", "s");

  if (!part1 || !part2) return null;

  const allData = { ...part1, ...part2 };
  const sectionKeys = Object.keys(allData)
    .filter(
      (key): key is `s${number}` => key.startsWith("s") && key !== "header",
    )
    .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));

  const renderContent = (content: string[] | string | undefined) => {
    if (!content) return null;
    if (typeof content === "string")
      return <p className="text-sm font-normal md:text-base">{content}</p>;
    return (
      <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
        {content.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  };

  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-8">
          {/* Header Section */}
          <header className="col-start gap-4">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
              {part1.header?.v1}
            </h1>
            <div className="col-start gap-1">
              <p className="text-lg font-normal uppercase">
                {part1.header?.v2}
              </p>
              <p className="text-lg font-normal">{part1.header?.v3}</p>
            </div>
            <div className="col-start gap-1 text-sm font-bold md:text-base">
              <p>
                Effective Date:{" "}
                <span className="font-normal">
                  {part1.header?.v4.split(": ")[1]}
                </span>
              </p>
              <p>
                Version:{" "}
                <span className="font-normal">
                  {part1.header?.v5.split(": ")[1]}
                </span>
              </p>
              <p>
                Region:{" "}
                <span className="font-normal">
                  {part1.header?.v6.split(": ")[1]}
                </span>
              </p>
            </div>
          </header>

          {/* Dynamic Sections */}
          {sectionKeys.map((key) => {
            const section = allData[key] as PolicySection;
            return (
              <div key={key} className="col-start w-full gap-3">
                <h3 className="border-Grey-900 w-full border-y-2 py-2 text-lg font-bold uppercase">
                  {section.v1}
                </h3>
                {section.v2 && (
                  <p className="text-sm font-semibold md:text-base">
                    {section.v2}
                  </p>
                )}
                {renderContent(section.v3)}
                {section.v4 && (
                  <div className="mt-2">{renderContent(section.v4)}</div>
                )}
                {renderContent(section.v5)}
                {section.v6 && (
                  <p className="mt-2 text-sm md:text-base">{section.v6}</p>
                )}
                {section.v7 && (
                  <p className="text-sm italic md:text-base">{section.v7}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
