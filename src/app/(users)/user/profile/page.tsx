import ProfileTab from "@/components/main/users/profile/profile-tab";
import AboutMeTab from "@/components/main/users/profile/tabs/about-me/about-me-tab";
import DeleteAccountTab from "@/components/main/users/profile/tabs/delete-account/delete-account-tab";
import PaymentTab from "@/components/main/users/profile/tabs/payment/payment-tab";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile",
};

export default async function page({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  const currentTab = params.tab || "about-me";

  const renderTabContent = () => {
    switch (currentTab) {
      case "about-me":
        return <AboutMeTab />;
      case "payment":
        return <PaymentTab />;
      case "delete-account":
        return <DeleteAccountTab />;
      default:
        return <AboutMeTab />;
    }
  };

  return (
    <main>
      <section className="w-full py-16">
        <div className="col-start container gap-6 py-16 md:py-24">
          <h1 className="text-Grey-900 text-3xl font-medium md:text-4xl">
            Profile
          </h1>
          <div className="grid size-full gap-6 overflow-hidden lg:grid-cols-[283px_1fr] lg:gap-0">
            <ProfileTab currentTab={currentTab} />
            <div className="h-full w-full overflow-hidden px-4 pb-8 hover:overflow-x-hidden hover:overflow-y-auto">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
