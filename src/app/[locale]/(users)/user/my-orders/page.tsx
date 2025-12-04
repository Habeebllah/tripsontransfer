import RenderMyOrder from "@/components/main/users/my-orders/render-my-order";
import { getAllRidesRequestsApi } from "@/services/apis/ride.api";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "My Order",
};

export default function Page() {
  const rsp = use(getAllRidesRequestsApi());
  console.log("🚀 ~ Page ~ rsp:", rsp)

  return (
    <main>
      <section className="bg-Grey-10 w-full">
        <div className="col-start container py-16">
          <h1 className="text-Grey-900 text-3xl font-medium md:text-4xl">
            My Trips
          </h1>

          <RenderMyOrder />
        </div>
      </section>
    </main>
  );
}
