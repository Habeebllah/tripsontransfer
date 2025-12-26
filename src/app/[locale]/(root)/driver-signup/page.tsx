import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Become a Driver",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Become a Driver on GetTranzport.
          </h1>
          <p className="text-base font-bold">
            Drive on your own terms. Earn more on long-distance and city-to-city
            trips.
          </p>
          <p className="text-sm font-normal md:text-base">
            GetTranzport is a world-wide fair fare pricing marketplace where
            drivers set their own prices and choose the trips they want.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Why Drive With GetTranzport?</h3>
            <p className="text-sm font-normal md:text-base">
              Unlike traditional ride platforms, GetTranzport gives drivers full
              control over pricing, routes, and schedules.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">What You Get</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Set Your Own Prices – No forced fares or surge control</li>
              <li>
                Choose Your Routes – city-to-city, airport pick-up & drop-off,
                and long-distance trips
              </li>
              <li>Higher Earnings – Better pay on longer rides</li>
              <li>Flexible Schedule – Drive when it works for you</li>
              <li>Transparent Marketplace – Passengers choose your offer.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Who Can Drive on GetTranzport?</h3>
            <p className="text-sm font-normal md:text-base">
              We welcome professional and independent drivers worldwide.
            </p>
            <p className="text-sm font-normal md:text-base">
              You can join if you have:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>A valid driver’s licence</li>
              <li>A registered and roadworthy vehicle</li>
              <li>Basic insurance coverage (as required locally)</li>
              <li>A smartphone with internet access.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Supported Vehicle Types:</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>🚗 Cars (sedans, SUVs)</li>
              <li>🚐 Vans (family, shuttle, cargo)</li>
              <li>🚌 Buses (group and charter trips).</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">How to Become a Driver</h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">1. Sign Up Online</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Visit{" "}
                    <Link
                      href="/driver-signup"
                      className="text-blue-600 hover:underline"
                    >
                      https://gettranzport.com/driver-signup
                    </Link>{" "}
                    or through mobile app and create your driver account.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">2. Submit Your Documents</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Upload required documents for verification. This helps keep
                    the platform safe and trusted.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">
                  3. Set Your Prices & Routes
                </h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Choose where you want to drive and how much you charge—your
                    business, your rules.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">4. Accept Trips You Like</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Review trip requests and accept only the rides that fit your
                    schedule.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">5. Drive & Earn</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Complete trips, get paid, and grow your income with
                    long-distance travel.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Driver Safety & Support</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Verified passenger bookings</li>
              <li>Secure trip management</li>
              <li>In-app communication tools</li>
              <li>Dedicated driver support</li>
              <li>Earn More With Long-Distance Trips.</li>
            </ul>
            <p className="text-sm font-normal md:text-base mt-2">
              GetTranzport is built for city-to-city and long-distance travel,
              where drivers earn more per trip compared to short city rides.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Ready to Start Driving?</h3>
            <p className="text-sm font-normal md:text-base">
              Take control of your income and drive on your terms.
            </p>
            <p className="text-sm font-normal md:text-base mt-2">
              👉 Sign up today at{" "}
              <Link href="https://app.gettranzport.com/" className="text-blue-600 hover:underline">
                GetTranzport.com
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
