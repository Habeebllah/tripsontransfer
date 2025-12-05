import EditVehicleForm from "@/components/main/carriers/settings/tabs/vehicle/edit-vehicle-form";
import BackButton from "@/components/ui/buttons/back-button";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getSingleVehicleApi } from "@/services/apis/carrier.api";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "Carrier - Edit Vehicle",
};

export default function Page(props: { params: Promise<{ id: string }> }) {
  const { id } = use(props.params);
  const rsp = use(getSingleVehicleApi(id));

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <section className="col-start border-Grey-50 roundex-xl gap-4 border bg-white p-5 pb-20 md:p-6 md:pb-40 lg:pb-8">
        <div className="flex-start gap-4">
          <BackButton className="rounded-full" />
          <h1 className="text-lg font-semibold md:text-xl">Edit Vehicles</h1>
        </div>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </section>
    );
  }

  const vehicle = rsp.body;
  console.log("🚀 ~ Page ~ vehicle:", vehicle);

  return (
    <section className="col-start border-Grey-50 roundex-xl gap-4 border bg-white p-5 pb-20 md:p-6 md:pb-40 lg:pb-8">
      <div className="flex-start gap-4">
        <BackButton className="rounded-full" />
        <h1 className="text-lg font-semibold md:text-xl">Edit Vehicles</h1>
      </div>
      <EditVehicleForm {...vehicle} />
    </section>
  );
}
