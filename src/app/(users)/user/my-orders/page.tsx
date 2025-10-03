import RenderMyOrder from "@/components/main/users/my-orders/render-my-order";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Order",
};

export default function Page() {
  return (
    <main>
      <section className="w-full py-16">
        <div className="col-start container mx-auto px-4 py-16 md:py-20">
          <h1 className="text-Grey-900 text-3xl font-medium md:text-4xl">
            My order
          </h1>

          <RenderMyOrder />
        </div>
      </section>
    </main>
  );
}
