import AddVehicleForm from "@/components/main/carriers/settings/tabs/vehicle/add-vehicle-form";
import BackButton from "@/components/ui/buttons/back-button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrier - Add New Vehicle",
};

export default function page() {
  return (
    <section className="col-start border-Grey-50 roundex-xl gap-4 border bg-white p-5 pb-20 md:p-6 md:pb-40 lg:pb-8">
      <div className="flex-start gap-4">
        <BackButton className="rounded-full" />
        <h1 className="text-lg font-semibold md:text-xl">Add vehicle</h1>
      </div>
      <AddVehicleForm />
    </section>
  );
}
