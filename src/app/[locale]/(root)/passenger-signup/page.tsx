import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign Up as a Passenger",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Sign Up as a Passenger on GetTranzport.
          </h1>
          <p className="text-base font-bold">
            Travel your way. Choose your driver. Pay a fair price.
          </p>
          <p className="text-sm font-normal md:text-base">
            GetTranzport connects you directly with drivers for city-to-city,
            airport pick-up & drop-off, and long-distance travel—without surge
            pricing.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Why Ride With GetTranzport?</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport is built for travelers who want transparency,
              comfort, and control.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">What You Get</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>
                Compare Driver Prices – Choose what fits your budget & vehicle
                type.
              </li>
              <li>No Surge Pricing – Clear fares set by drivers</li>
              <li>Long-Distance & city-to-city Travel</li>
              <li>Cars, Vans & Buses Available</li>
              <li>Secure Bookings & Support.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Who Can Sign Up?</h3>
            <p className="text-sm font-normal md:text-base">
              Anyone can join as a passenger.
            </p>
            <p className="text-sm font-normal md:text-base">
              All you need is:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>A smartphone & internet-enabled device</li>
              <li>An email address & phone number</li>
              <li>A destination in mind.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">How Passenger Signup Works</h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">1. Create Your Account</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Visit{" "}
                    <Link
                      href="/passenger-signup"
                      className="text-blue-600 hover:underline"
                    >
                      https://gettranzport.com/passenger-signup
                    </Link>{" "}
                    or through GetTranzport&apos;s mobile apps and register in
                    minutes.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">2. Enter Your Trip Details</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Choose your pickup location, destination, date, and
                    preferred vehicle type.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">3. View Available Drivers</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    See verified drivers offering your route with their prices and
                    vehicle options.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">4. Choose & Book</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Select the driver that suits you best and confirm your
                    booking securely.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">
                  5. Pay required fares with service fees & relevant taxes
                </h4>
              </div>
              <div>
                <h4 className="text-base font-bold">6. Travel With Confidence</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Meet your driver, track your trip, and enjoy reliable
                    long-distance travel.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Travel Options Available</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>🚗 Private intercity rides</li>
              <li>✈️ Airport transfers</li>
              <li>🚐 Group and family travel</li>
              <li>🚌 Bus and charter rentals.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Passenger Safety & Support</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Verified drivers</li>
              <li>Secure trip management</li>
              <li>In-app communication</li>
              <li>Customer support when you need it.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Ready to Get Started?</h3>
            <p className="text-sm font-normal md:text-base">
              Sign up today and experience fair, flexible, and transparent
              travel.
            </p>
            <p className="text-sm font-normal md:text-base mt-2">
              👉{" "}
              <Link href="https://app.gettranzport.com/" className="text-blue-600 hover:underline">
                Join GetTranzport now
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
