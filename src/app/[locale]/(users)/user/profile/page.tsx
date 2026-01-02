import AccountInfo from "@/components/main/users/profile/tabs/account-info/account-info";
import DeleteAccount from "@/components/main/users/profile/tabs/delete-account";
import PassengerNotification from "@/components/main/users/profile/tabs/passenger-notification";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile Settings",
};

export default function page() {
  return (
    <main className="px-6">
      <section className="bg-Grey-10 w-full">
        <div className="col-start gap-6 py-12">
          <h1 className="text-Grey-900 text-3xl font-medium md:text-4xl">
            Settings
          </h1>
          <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
            <AccountInfo />
            <div className="col-start w-full gap-5">
              <PassengerNotification />
              {/* <CarrierNotification /> */}
              <DeleteAccount />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
