import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "City-to-City Rides",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            City-to-City Rides.
          </h1>
          <p className="text-base font-bold">
            Comfortable, reliable, and fairly priced travel between cities—on
            your terms.
          </p>
          <p className="text-sm font-normal md:text-base">
            GetTranzport connects passengers with verified drivers for
            city-to-city and long-distance rides without surge pricing.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              Travel Between Cities With Confidence
            </h3>
            <p className="text-sm font-normal md:text-base">
              Skip crowded buses and expensive flights. With GetTranzport, you
              choose your driver, compare prices, and enjoy private intercity
              travel tailored to your schedule.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              Why Choose GetTranzport for City-to-City Travel?
            </h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>No Surge Pricing – Drivers set transparent fares</li>
              <li>Compare Prices & Drivers – Choose what works for you</li>
              <li>
                Private & Comfortable Rides ( that&apos;s why it&apos;s called
                ride-hire )
              </li>
              <li>Cars, Vans & Buses Available</li>
              <li>Direct Door-to-Door Travel.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">How City-to-City Rides Work</h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">1. Enter Your Cities</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Select your pickup city, destination city, travel date, and
                    number of passengers.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">2. View Available Drivers</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    See verified drivers offering your route with vehicle type and
                    pricing.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">3. Compare & Book</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Choose the driver that fits your comfort, timing, and
                    budget, then book securely.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">4. Meet Your Driver</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Your driver arrives at the agreed pickup point, ready for
                    your intercity trip.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">5. Enjoy the Journey</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Relax and travel comfortably with support available
                    throughout your ride.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">City-to-City Ride Options</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>🚗 Private intercity rides</li>
              <li>🚐 Family and group travel</li>
              <li>🚌 Bus and charter services</li>
              <li>💼 Business and executive trips.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              Safety & Support You Can Trust
            </h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Verified Drivers and vehicles</li>
              <li>Secure trip handling</li>
              <li>In-app communication</li>
              <li>Customer support when needed.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              Book Your City-to-City Ride Today.
            </h3>
            <p className="text-sm font-normal md:text-base">
              Travel smarter between cities with fair pricing and flexible
              options.
            </p>
            <p className="text-sm font-normal md:text-base mt-2">
              👉{" "}
              <Link href="https://app.gettranzport.com/" className="text-blue-600 hover:underline">
                GetTranzport.com
              </Link>{" "}
              — City-to-City Travel Made Simple.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
