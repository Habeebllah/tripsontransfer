import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            How GetTranzport Works
          </h1>
          <p className="text-sm font-normal md:text-base">
            GetTranzport is a world-wide, transparent ride-hire marketplace that
            connects passengers directly with drivers for city-to-city, airport
            pick-up & drop-off, and long-distance travel—without surge pricing
            or hidden fees.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">For Passengers</h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">1. Enter Your Trip Details</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Choose your pickup city, destination, travel date, vehicle
                    type (car, van, bus), and number of passengers.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">2. View Available Drivers</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    See verified drivers offering the route you want. Each
                    driver sets their own price, vehicle, and availability.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">3. Compare Prices & Drivers</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Compare fares, vehicle options, and driver profiles. Choose
                    the option that best fits your budget and comfort.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">4. Book Securely</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Confirm your booking on the platform. Payments and trip
                    details are securely handled for peace of mind.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">5. Travel With Confidence</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Meet your driver, enjoy your trip, and track progress.
                    Support is available throughout your journey.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">For Drivers</h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">1. Sign Up & Get Verified</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Register as a driver, submit required documents, and
                    complete verification.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">2. Set Your Own Prices</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Choose your routes, vehicle type, and pricing—no forced
                    rates or surge controls.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">3. Accept Trips You Want</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Review trip requests and accept only the rides that work for
                    you.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">4. Complete Trips & Earn More.</h4>
              </div>
              <div>
                <h4 className="text-base font-bold">
                  5. Provide safe, reliable service and earn more on long-distance
                  and city-to-city trips.
                </h4>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Why Choose GetTranzport?</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>No Surge Pricing – Drivers set fair prices</li>
              <li>Transparent Marketplace – Passengers choose</li>
              <li>Intercity & Long Distance.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Focus - Fleet of Vehicles</h3>
            <p className="text-sm font-normal md:text-base">
              Cars, Vans, Minibus, Parcel-Car, & Buses.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Available Facilities</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Global Platform</li>
              <li>Verified Drivers & Secure Payments.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Ready to Get Started?</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>🚗 Passengers: Book your next trip with confidence</li>
              <li>🚘 Drivers: Join and earn on your own terms.</li>
            </ul>
            <p className="text-sm font-normal md:text-base mt-2">
              👉{" "}
              <Link href="https://app.gettranzport.com/" className="text-blue-600 hover:underline">
                GetTranzport.com
              </Link>{" "}
              — Travel Fairly. Travel Smartly.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
