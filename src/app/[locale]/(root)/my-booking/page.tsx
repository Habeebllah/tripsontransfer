import AdditionalInfo from "@/components/main/users/my-orders/additional-info";
import BookingInfo from "@/components/main/users/my-orders/booking-info";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getCurrencyFromCookie } from "@/lib/currency-cookie";
import { CURRENCIES } from "@/mocks/constants";
import { getAllVehicleCategoriesApi } from "@/services/apis/ride.api";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Booking",
};

export default async function page(props: {
  searchParams: Promise<{ tab: RideTab }>;
}) {
  const { tab } = await props.searchParams;
  const currentTab = tab || "ride";
  const currencyCode = await getCurrencyFromCookie();
  const currency = currencyCode ? CURRENCIES[currencyCode] : CURRENCIES.USD;

  let allVehicleCategories: VehicleCategory[] = [];
  let currentPage = 1;
  let hasNext = true;
  let error = null;

  while (hasNext) {
    const rsp = await getAllVehicleCategoriesApi(currency.code, currentPage);

    if (!rsp.ok) {
      if (currentPage === 1) {
        error = rsp;
      }
      break;
    }

    if (rsp.body.results) {
      allVehicleCategories = [...allVehicleCategories, ...rsp.body.results];
    }

    if (rsp.body.next) {
      currentPage++;
    } else {
      hasNext = false;
    }
  }

  return (
    <main className="container py-8">
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
        <BookingInfo />

        {error ? (
          <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
            <ErrorUI
              code={error.body.code}
              message={error.body.message}
              description={error.body.description}
            />
          </div>
        ) : (
          <AdditionalInfo
            currentTab={currentTab}
            vehicleCategories={allVehicleCategories}
          />
        )}
      </section>
    </main>
  );
}
