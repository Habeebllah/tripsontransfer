import BackButton from "@/components/ui/buttons/back-button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrier - Ride Details",
};

export default function page() {
  return (
    <section className="col-start w-full bg-white">
      <nav className="border-Grey-50 flex-start w-full gap-5 border-b px-4 py-8">
        <BackButton className="rounded-full" />
        <h1 className="text-lg font-semibold md:text-xl">Ride Details</h1>
      </nav>
      <div className="grid w-full grid-cols-1 items-start justify-start gap-5 px-5 pb-8 md:grid-cols-2">
        <div className="md:border-Grey-100 col-start size-full gap-5 pt-6 pr-4 md:border-r"></div>
        <div className="size-full py-5"></div>
      </div>
    </section>
  );
}
