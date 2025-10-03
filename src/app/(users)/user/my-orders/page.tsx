import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Order",
};

export default function page() {
  return (
    <main>
      <section className="w-full py-16">
        <div className="col-start container gap-6 py-16 md:py-24">
          <h1 className="text-Grey-900 text-3xl font-medium md:text-4xl">
            My order
          </h1>
        </div>
      </section>
    </main>
  );
}
