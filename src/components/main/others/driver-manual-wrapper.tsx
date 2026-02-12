"use client";

import { getI18nData } from "@/helpers/i18n-helper";
import {
  DriverManualDataSchema,
  ModuleCommunication,
  ModuleConfig,
  ModuleEarnings,
  ModuleHome,
  ModuleKeyValueList,
  ModuleLifecycle,
  ModuleLogin,
  ModuleSimpleDescription,
  ModuleSimpleList,
} from "@/types/translation";
import Link from "next/link";
import { useTranslation } from "react-i18next";

interface Part1 {
  header: DriverManualDataSchema["header"];
  nav: DriverManualDataSchema["nav"];
  m1: ModuleLogin;
}

interface Part2 {
  m2: ModuleHome;
  m3: ModuleLifecycle;
  m4: ModuleCommunication;
}

interface Part3 {
  m5: ModuleEarnings;
  m6: ModuleConfig;
  m7: ModuleSimpleList;
  m8: ModuleSimpleDescription;
}

interface Part4 {
  m9: { title: string; description: string; items: string[] };
  m10: ModuleKeyValueList;
  m11: ModuleKeyValueList;
  m12: ModuleKeyValueList;
  footer: DriverManualDataSchema["footer"];
}

export default function DriverManualWrapper() {
  const { t } = useTranslation();

  const part1 = getI18nData<Part1>(t, "driver_manual_part_1", "s");
  const part2 = getI18nData<Part2>(t, "driver_manual_part_2", "s");
  const part3 = getI18nData<Part3>(t, "driver_manual_part_3", "s");
  const part4 = getI18nData<Part4>(t, "driver_manual_part_4", "s");

  // 2. Early return if data hasn't loaded yet
  if (!part1 || !part2 || !part3 || !part4) return null;

  const td: DriverManualDataSchema = {
    header: part1.header,
    nav: part1.nav,
    modules: {
      m1: part1.m1,
      m2: part2.m2,
      m3: part2.m3,
      m4: part2.m4,
      m5: part3.m5,
      m6: part3.m6,
      m7: part3.m7,
      m8: part3.m8,
      m9: part4.m9,
      m10: part4.m10,
      m11: part4.m11,
      m12: part4.m12,
    },
    footer: part4.footer,
  };

  // For the Nav, we can still iterate safely because all modules have a 'title'
  const moduleEntries = Object.entries(td.modules);

  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-8">
          <header className="col-start gap-3">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
              {td.header.title}
            </h1>
            <p className="text-Grey-600 text-base font-medium md:text-lg">
              {td.header.subtitle}
            </p>
          </header>

          <nav
            className="col-start border-Grey-200 bg-Grey-25 gap-3 rounded-xl border p-6"
            aria-label="Table of contents"
          >
            <h2 className="text-lg font-bold">{td.nav.title}</h2>
            <ol className="col-start gap-2 text-sm md:text-base">
              {moduleEntries.map(([key, module], i) => (
                <li key={key}>
                  <Link
                    href={`#${key}`}
                    className="text-Grey-700 hover:text-Secondary-900 hover:underline"
                  >
                    {td.nav.module_label} {i + 1}:{" "}
                    {module.title.split(": ")[1] || module.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <article className="col-start gap-10">
            {/* MODULE 1 */}
            <section id="m1" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m1.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {td.modules.m1.description}
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">
                  {td.modules.m1.methods_title}
                </h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {td.modules.m1.methods.map((method, i) => (
                    <li key={i}>{method}</li>
                  ))}
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">
                  {td.modules.m1.steps_title}
                </h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  {td.modules.m1.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">
                  {td.modules.m1.system_behavior.title}
                </h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {td.modules.m1.system_behavior.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="m2" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m2.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {td.modules.m2.description}
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">
                  {td.modules.m2.tabs_title}
                </h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>
                    <strong>
                      {td.modules.m2.tabs.new_requests.split(" — ")[0]}
                    </strong>{" "}
                    — {td.modules.m2.tabs.new_requests.split(" — ")[1]}
                  </li>
                  <li>
                    <strong>
                      {td.modules.m2.tabs.my_offers.split(" — ")[0]}
                    </strong>{" "}
                    — {td.modules.m2.tabs.my_offers.split(" — ")[1]}
                  </li>
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">
                  {td.modules.m2.actions_title}
                </h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  {td.modules.m2.actions.map((action, i) => (
                    <li key={i}>{action}</li>
                  ))}
                </ol>
                <p className="mt-2 text-sm font-normal md:text-base">
                  {td.modules.m2.footer_note}
                </p>
              </div>
            </section>

            {/* MODULE 3 */}
            <section id="m3" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m3.title}
              </h2>
              <div className="col-start gap-4">
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m3.scheduled.title}
                  </h3>
                  <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                    {td.modules.m3.scheduled.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m3.confirmed.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m3.confirmed.description}
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m3.in_progress.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m3.in_progress.description}
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m3.completed.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m3.completed.description}
                  </p>
                </div>
              </div>
            </section>

            {/* MODULE 4 */}
            <section id="m4" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m4.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {td.modules.m4.description}
              </p>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>
                  <strong>{td.modules.m4.methods.call.split(" — ")[0]}</strong>{" "}
                  — {td.modules.m4.methods.call.split(" — ")[1]}
                </li>
                <li>
                  <strong>{td.modules.m4.methods.chat.split(" — ")[0]}</strong>{" "}
                  — {td.modules.m4.methods.chat.split(" — ")[1]}
                </li>
              </ul>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">
                  {td.modules.m4.rules.title}
                </h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {td.modules.m4.rules.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* MODULE 5 */}
            <section id="m5" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m5.title}
              </h2>
              <div className="col-start gap-4">
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m5.earnings.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m5.earnings.description}
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m5.pending.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m5.pending.description}
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m5.payout_methods.title}
                  </h3>
                  <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                    {td.modules.m5.payout_methods.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m5.history.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m5.history.description}
                  </p>
                </div>
              </div>
            </section>

            {/* MODULE 6 */}
            <section id="m6" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m6.title}
              </h2>
              <div className="col-start gap-4">
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m6.vehicles.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m6.vehicles.description}
                  </p>
                  <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                    {td.modules.m6.vehicles.images.map((img, i) => (
                      <li key={i}>{img}</li>
                    ))}
                  </ul>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m6.vehicles.footer}
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m6.capacity.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m6.capacity.description}
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">
                    {td.modules.m6.type_toggles.title}
                  </h3>
                  <p className="text-sm font-normal md:text-base">
                    {td.modules.m6.type_toggles.description}
                  </p>
                  <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                    <li>{td.modules.m6.type_toggles.list}</li>
                  </ul>
                  <div className="col-start mt-2 gap-1 text-sm font-normal md:text-base">
                    <p>
                      <strong>
                        {td.modules.m6.type_toggles.on.split(" → ")[0]}
                      </strong>{" "}
                      → {td.modules.m6.type_toggles.on.split(" → ")[1]}
                    </p>
                    <p>
                      <strong>
                        {td.modules.m6.type_toggles.off.split(" → ")[0]}
                      </strong>{" "}
                      → {td.modules.m6.type_toggles.off.split(" → ")[1]}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* MODULE 7 */}
            <section id="m7" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m7.title}
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                {td.modules.m7.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            {/* MODULE 8 */}
            <section id="m8" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m8.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {td.modules.m8.description}
              </p>
              <p className="text-sm font-normal md:text-base">
                {td.modules.m8.example}
              </p>
            </section>

            {/* MODULE 9 */}
            <section id="m9" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m9.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {td.modules.m9.description}
              </p>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                {td.modules.m9.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            {/* MODULE 10 */}
            <section id="m10" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m10.title}
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                {Object.entries(td.modules.m10.items).map(([key, val], i) => (
                  <li key={i}>
                    <strong>{val.split(" — ")[0]}</strong> —{" "}
                    {val.split(" — ")[1]}
                  </li>
                ))}
              </ul>
            </section>

            {/* MODULE 11 */}
            <section id="m11" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m11.title}
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                {Object.entries(td.modules.m11.items).map(([key, val], i) => (
                  <li key={i}>
                    <strong>{val.split(" — ")[0]}</strong> —{" "}
                    {val.split(" — ")[1]}
                  </li>
                ))}
              </ul>
            </section>

            {/* MODULE 12 */}
            <section id="m12" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {td.modules.m12.title}
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                {Object.entries(td.modules.m12.items).map(([key, val], i) => (
                  <li key={i}>
                    <strong>{val.split(" — ")[0]}</strong> —{" "}
                    {val.split(" — ")[1]}
                  </li>
                ))}
              </ul>
            </section>
          </article>

          <footer className="col-start border-Grey-200 gap-2 border-t pt-6">
            <p className="text-Grey-600 text-sm font-medium">
              {td.footer.text}{" "}
              <Link href="/support" className="text-blue-600 hover:underline">
                {td.footer.link_text}
              </Link>
              .
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}
