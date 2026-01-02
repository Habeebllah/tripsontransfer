import RenderMyOrder from "@/components/main/users/my-orders/render-my-order";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "My Order",
};

export default function Page(props: {
  searchParams: Promise<{
    status: "all" | "active" | "history";
    page?: string;
  }>;
}) {
  const { status, page } = use(props.searchParams);

  return (
    <main className="px-6">
      <section className="bg-Grey-10  w-full">
        <div className="col-start py-16">
          <h1 className="text-Grey-900 text-3xl font-medium md:text-4xl">
            My Trips
          </h1>

          <RenderMyOrder status={status} page={Number(page ?? 1)} />
        </div>
      </section>
    </main>
  );
}
