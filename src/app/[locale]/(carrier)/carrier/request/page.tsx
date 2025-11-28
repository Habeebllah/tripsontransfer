import RequestTabs from "@/components/main/carriers/request/request-tabs";
import MyRequestOfferTab from "@/components/main/carriers/request/tabs/my-request-offer-tab";
import NewRequestTab from "@/components/main/carriers/request/tabs/new-request-tab";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "Carrier - Request",
};

export default function Page(props: {
  searchParams: Promise<{ tab: "new-request" | "my-request-offer" }>;
}) {
  const { tab } = use(props.searchParams);
  const currentTab = tab || "new-request";

  const renderUi = () => {
    switch (currentTab) {
      case "new-request":
        return <NewRequestTab />;
      case "my-request-offer":
        return <MyRequestOfferTab />;
      default:
        return <div>Not a valid tab option</div>;
    }
  };

  return (
    <section className="col-start w-full gap-6 pt-4 px-4 pb-5 md:px-6">
      <RequestTabs currentTab={currentTab} />
      <div className="w-full">{renderUi()}</div>
    </section>
  );
}
