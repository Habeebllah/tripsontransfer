"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import {
  PassengerManualPart1,
  PassengerManualPart2,
  PassengerManualPart3,
} from "@/types/translation";
import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function PassengerManualWrapper() {
  const { t } = useTranslation();
  const p1 = getI18nData<PassengerManualPart1>(
    t,
    "passenger_manual_part_1",
    "s",
  );
  const p2 = getI18nData<PassengerManualPart2>(
    t,
    "passenger_manual_part_2",
    "s",
  );
  const p3 = getI18nData<PassengerManualPart3>(
    t,
    "passenger_manual_part_3",
    "s",
  );

  // Type-safe guard
  if (!p1 || !p2 || !p3) return null;

  const modules = {
    m1: p1.m1,
    m2: p1.m2,
    m3: p2.m3,
    m4: p2.m4,
    m5: p2.m5,
    m6: p2.m6,
    m7: p3.m7,
    m8: p3.m8,
    m9: p3.m9,
    m10: p3.m10,
  };

  const moduleEntries = Object.entries(modules);

  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-8">
          <header className="col-start gap-3">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
              {p1.header.title}
            </h1>
            <p className="text-Grey-600 text-base font-medium md:text-lg">
              {p1.header.subtitle}
            </p>
          </header>

          <nav
            className="col-start border-Grey-200 bg-Grey-25 gap-3 rounded-xl border p-6"
            aria-label="Table of contents"
          >
            <h2 className="text-lg font-bold">Contents</h2>
            <ol className="col-start gap-2 text-sm md:text-base">
              {moduleEntries.map(([key, module], i) => (
                <li key={key}>
                  <Link
                    href={`#${key}`}
                    className="text-Grey-700 hover:text-Secondary-900 hover:underline"
                  >
                    {p1.nav.module_label} {i + 1}:{" "}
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
                {p1.m1.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {p1.m1.description}
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p1.m1.methods_title}</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {p1.m1.methods.map((method) => (
                    <li key={method}>{method}</li>
                  ))}
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p1.m1.steps_title}</h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  {p1.m1.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">
                  {p1.m1.system_behavior.title}
                </h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {p1.m1.system_behavior.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* MODULE 2 */}
            <section
              id="m2"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p1.m2.title}
              </h2>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p1.m2.types_title}</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {p1.m2.types.map((type) => (
                    <li key={type}>{type}</li>
                  ))}
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p1.m2.actions_title}</h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  {p1.m2.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">
                  {p1.m2.next_steps.title}
                </h4>
                <p className="text-sm font-normal md:text-base">
                  {p1.m2.next_steps.text}
                </p>
              </div>
            </section>

            {/* MODULE 3 */}
            <section
              id="m3"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p2.m3.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {p2.m3.description}
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p2.m3.actions_title}</h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  {p2.m3.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">
                  {p2.m3.next_steps.title}
                </h4>
                <p className="text-sm font-normal md:text-base">
                  {p2.m3.next_steps.text}
                </p>
              </div>
            </section>

            {/* MODULE 4 */}
            <section id="m4" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p2.m4.title}
              </h2>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p2.m4.methods_title}</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {p2.m4.methods.map((method) => (
                    <li key={method}>{method}</li>
                  ))}
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p2.m4.actions_title}</h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  {p2.m4.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">
                  {p2.m4.after_payment.title}
                </h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {p2.m4.after_payment.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* MODULE 5 */}
            <section
              id="m5"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p2.m5.title}
              </h2>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p2.m5.channels_title}</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {p2.m5.channels.map((channel) => (
                    <li key={channel}>{channel}</li>
                  ))}
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p2.m5.rules_title}</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {p2.m5.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">
                  {p2.m5.best_practice.title}
                </h4>
                <p className="text-sm font-normal md:text-base">
                  {p2.m5.best_practice.text}
                </p>
              </div>
            </section>

            {/* MODULE 6 */}
            <section
              id="m6"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p2.m6.title}
              </h2>
              <div className="col-start gap-4">
                {Object.values(p2.m6.items).map((item) => (
                  <div key={item.title} className="col-start gap-2">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-sm font-normal md:text-base">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* MODULE 7 */}
            <section id="m7" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p3.m7.title}
              </h2>
              <p className="text-sm font-normal md:text-base">{p3.m7.p1}</p>
              <p className="text-sm font-normal md:text-base">{p3.m7.p2}</p>
            </section>

            {/* MODULE 8 */}
            <section
              id="m8"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p3.m8.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {p3.m8.description}
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">{p3.m8.receipts_title}</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  {p3.m8.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* MODULE 9 */}
            <section
              id="m9"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p3.m9.title}
              </h2>
              <p className="text-sm font-normal md:text-base">
                {p3.m9.description}
              </p>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <p className="text-sm font-normal md:text-base">
                  <strong>{p3.m9.note}</strong>
                </p>
              </div>
            </section>

            {/* MODULE 10 */}
            <section id="m10" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                {p3.m10.title}
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                {p3.m10.items.map((item, idx) => {
                  const [title, description] = item.split(" — ");
                  return (
                    <li key={idx}>
                      <strong>{title}</strong>{" "}
                      {description ? `— ${description}` : ""}
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* IMPORTANT NOTES */}
            <section className="col-start border-Grey-200 bg-Grey-25 scroll-mt-24 gap-4 rounded-xl border p-6">
              <h2 className="text-xl font-bold md:text-2xl">
                {p3.notes.title}
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                {p3.notes.items.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          </article>

          <footer className="col-start border-Grey-200 gap-2 border-t pt-6">
            <p className="text-Grey-600 text-sm font-medium">
              {p3.footer.text}{" "}
              <Link href="/support" className="text-blue-600 hover:underline">
                {p3.footer.link_text}
              </Link>
              .
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}
