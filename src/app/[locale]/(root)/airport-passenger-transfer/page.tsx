import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Airport Passenger Transfer",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Airport Passenger Transfer.
          </h1>
          <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
            <li>
              Reliable airport transfers with fair pricing, professional
              drivers, and zero stress.
            </li>
            <li>
              GetTranzport connects passengers with verified drivers for
              comfortable airport pickup and drop-off services worldwide.
            </li>
            <li>Travel To and From the Airport With Ease.</li>
          </ul>
          <p className="text-sm font-normal md:text-base">
            Whether you’re flying for business, vacation, or family travel,
            GetTranzport ensures a smooth and dependable Airport Passenger
            transfer—without surge pricing or hidden charges.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              Why Choose GetTranzport for Airport Passenger Transfers?
            </h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>No Surge Pricing – Drivers set transparent fares</li>
              <li>
                Compare Driver Options – Choose price, vehicle, and comfort
              </li>
              <li>On-Time Pickup & Drop-Off</li>
              <li>Cars, Vans & Buses Available</li>
              <li>Local & Long-Distance Airport Trips.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              How Airport Passenger Transfers Work
            </h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">
                  1. Enter Your Airport Trip
                </h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Choose your airport, pickup or drop-off location, travel
                    date, and number of passengers.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">
                  2. View Available Drivers
                </h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    See verified drivers offering airport transfer services with
                    their vehicle type and price.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">3. Compare & Book</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Select the driver that fits your schedule, comfort needs,
                    and budget.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">4. Meet Your Driver</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Your driver arrives on time at the agreed location for a
                    smooth transfer.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">5. Travel Comfortably</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Enjoy a safe, reliable ride to or from the airport with
                    support available when needed.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              Airport Passenger Transfer Options
            </h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>✈️ Airport pickup and drop-off</li>
              <li>🧳 Business and executive transfers</li>
              <li>👨‍👩‍👧 Family and group airport rides</li>
              <li>🚌 Bus and van airport transfers.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Passenger Safety & Support</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Verified Drivers and vehicles</li>
              <li>Secure trip management</li>
              <li>In-app communication tools.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Customer Support Assistance:</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Book Your Airport Passenger Transfer Today</li>
              <li>
                Start your journey stress-free with fair pricing and trusted
                drivers.
              </li>
            </ul>
            <p className="text-sm font-normal md:text-base mt-2">
              👉{" "}
              <Link href="https://app.gettranzport.com/" className="text-blue-600 hover:underline">
                GetTranzport.com
              </Link>{" "}
              — Your Airport Ride, Your Choice
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
