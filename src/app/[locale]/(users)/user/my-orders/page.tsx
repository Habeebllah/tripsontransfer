import RenderMyOrder from "@/components/main/users/my-orders/render-my-order";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "My Order",
};

export default function Page(props: {
  searchParams: Promise<{ status: "all" | "active" | "history" }>;
}) {
  const { status } = use(props.searchParams);

  return (
    <main>
      <section className="bg-Grey-10 w-full">
        <div className="col-start container py-16">
          <h1 className="text-Grey-900 text-3xl font-medium md:text-4xl">
            Passenger Trips
          </h1>

          <RenderMyOrder status={status} />
        </div>
      </section>
    </main>
  );
}
