import SettingsTab from "@/components/main/carriers/settings/settings-tab";
import AccountProfileTab from "@/components/main/carriers/settings/tabs/account-profile-tab";
import CarrierProfileTab from "@/components/main/carriers/settings/tabs/carrier-profile-tab";
import DocumentsTab from "@/components/main/carriers/settings/tabs/documents-tab";
import NotificationTab from "@/components/main/carriers/settings/tabs/notification-tab";
import PaymentTab from "@/components/main/carriers/settings/tabs/payment-tab/payment-tab";
import PreferredPickupAreasTab from "@/components/main/carriers/settings/tabs/preferred-pickup-areas-tab";
import ReviewsTab from "@/components/main/carriers/settings/tabs/reviews-tab";
import SupportTab from "@/components/main/carriers/settings/tabs/support-tab";
import UsersTab from "@/components/main/carriers/settings/tabs/users-tab";
import VehicleTab from "@/components/main/carriers/settings/tabs/vehicle-tab";
import BackButton from "@/components/ui/buttons/back-button";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { cn } from "@/lib/utils";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "Carrier - Setting",
};

export default function Page(props: {
  searchParams: Promise<{ tab?: string; query?: string; page?: string }>;
}) {
  const { tab, query, page } = use(props.searchParams);

  const currentTab = tab;
  const currentQuery = query || "overview";

  const renderTabContent = () => {
    switch (currentTab) {
      case "carrier-profile":
        return <CarrierProfileTab entityType="legalEntity" />;
      case "carrier-individual-profile":
        return <CarrierProfileTab entityType="individual" />;
      case "personal-info":
        return <AccountProfileTab />;
      case "vehicle":
        return <VehicleTab page={Number(page ?? 1)} />;
      case "documents":
        return <DocumentsTab />;
      case "preferred-pickup-areas":
        return <PreferredPickupAreasTab page={Number(page ?? 1)} />;
      case "payment":
        return <PaymentTab currentQuery={currentQuery} />;
      case "notification":
        return <NotificationTab />;
      case "reviews":
        return <ReviewsTab page={Number(page ?? 1)} />;
      case "users":
        return <UsersTab page={Number(page ?? 1)} />;
      case "support":
        return <SupportTab />;
      default:
        return <div>Not a valid tab</div>;
    }
  };

  return (
    <main className="grid size-full gap-6 overflow-hidden bg-white px-4 py-8 pb-20 lg:grid-cols-[283px_1fr] lg:pb-14">
      <div className={cn(currentTab ? "hidden lg:block" : "block")}>
        <SettingsTab currentTab={currentTab ?? ""} />
      </div>
      <section
        className={cn(
          "border-Grey-50 h-full w-full overflow-hidden rounded-xl border px-4 py-8 hover:overflow-x-hidden hover:overflow-y-auto",
          !currentTab ? "hidden lg:block" : "block",
        )}
      >
        {currentTab && (
          <div className="mb-6 lg:hidden">
            <BackButton />
          </div>
        )}
        {currentTab ? (
          <div className="pb-14">{renderTabContent()}</div>
        ) : (
          <div className="h-full lg:flex lg:items-center lg:justify-center">
            <EmptyUI
              iconSource="/svgs/setting.svg"
              content="Carrier/driver settings"
              descripton="Choose a setting from the menu to get started"
            />
          </div>
        )}
      </section>
    </main>
  );
}
