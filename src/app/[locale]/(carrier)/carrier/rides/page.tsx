import RideTabs from "@/components/main/carriers/rides/ride-tabs";
import PastTab from "@/components/main/carriers/rides/tabs/past-tab";
import ScheduledTab from "@/components/main/carriers/rides/tabs/scheduled-tab";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "Carrier - Rides",
};

export default function Page(props: {
  searchParams: Promise<{ tab: "scheduled-rides" | "completed-rides" }>;
}) {
  const { tab } = use(props.searchParams);
  const currentTab = tab || "scheduled-rides";

  const renderUi = () => {
    switch (currentTab) {
      case "scheduled-rides":
        return <ScheduledTab />;
      case "completed-rides":
        return <PastTab />;
      default:
        return <div>Not a valid tab option</div>;
    }
  };

  return (
    <section className="col-start w-full gap-6 px-5 pt-4 pb-5 md:px-6">
      <RideTabs currentTab={currentTab} />
      <div className="w-full">{renderUi()}</div>
    </section>
  );
}
