"use client";

import EditVehicleForm from "@/components/main/carriers/settings/tabs/vehicle/edit-vehicle-form";
import BackButton from "@/components/ui/buttons/back-button";

export default function page() {
  return (
    <section className="col-start border-Grey-50 roundex-xl gap-4 border bg-white p-5 md:p-6">
      <div className="flex-start gap-4">
        <BackButton className="rounded-full" />
        <h1 className="text-lg font-semibold md:text-xl">Edit Vehicles</h1>
      </div>
      <EditVehicleForm />
    </section>
  );
}
