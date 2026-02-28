
import { Metadata } from "next";
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Taxi Rides to Cities | Book City-to-City Taxi Online",
};

export default function TaxiPage() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            🚕 Taxi Rides to Cities | Book City-to-City Taxi Online: GetTranzport - Ubiquitous Ride.
          </h1>
          <p className="text-base font-bold">
            Book a taxi ride to any city directly on GetTranzport.com.
          </p>
          <p className="text-sm font-normal md:text-base">
            We provide safe, reliable, and affordable city-to-city taxi services for airport transfers, business travel, family trips, and long-distance journeys.
          </p>
          
          <div className="col-start gap-2">
            <p className="text-sm font-normal md:text-base">
              <Link href="/book-ride" className="text-blue-600 hover:underline">
                👉 Book your taxi online in seconds
              </Link>
            </p>
            <p className="text-sm font-normal md:text-base">
              👉 Quoted pricing • Professional drivers • 24/7 service.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🌍 What Is a Taxi Ride to Cities?</h3>
            <p className="text-sm font-normal md:text-base">
              A taxi ride to cities is a private transport service that takes you from one city to another using a dedicated professional driver.
            </p>
            <p className="text-sm font-normal md:text-base">
              With GetTranzport you can book:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>City-to-city taxi rides</li>
              <li>Airport to city transfers</li>
              <li>Business and executive travels</li>
              <li>Tourism and family trips</li>
              <li>Long-distance private transport</li>
              <li>No ride-sharing. No vehicle changes.</li>
              <li>Just one smooth journey.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🖥 How to Book a City-to-City Taxi Online</h3>
            <p className="text-sm font-normal md:text-base">
              Booking your ride on GetTranzport.com is simple:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>1️⃣ Enter your pickup city</li>
              <li>2️⃣ Enter your destination city</li>
              <li>3️⃣ Choose your vehicle type</li>
              <li>4️⃣ See your fare instantly</li>
              <li>5️⃣ Confirm your booking</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Your driver will be assigned and confirmed online.
            </p>
            <p className="text-sm font-normal md:text-base">
              <Link href="/book-ride" className="text-blue-600 hover:underline">
                👉 Start your taxi booking now.
              </Link>
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">💡 Why Book with GetTranzport?</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>✔ Transparent quoted pricing</li>
              <li>✔ No surge charges</li>
              <li>✔ Professional licensed drivers</li>
              <li>✔ Comfortable long-distance vehicles</li>
              <li>✔ 24/7 online booking</li>
              <li>✔ International service.</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              GetTranzport - Ubiquitous Ride is designed for people who want reliable city-to-city transportation without surprises.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">✈️ Airport & Intercity Transfers</h3>
            <p className="text-sm font-normal md:text-base">
              We provide taxi rides between:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Cities and airports</li>
              <li>Hotels and business locations</li>
              <li>Homes and travel hubs</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Whether you’re flying out or arriving in a new city, your ride is ready.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">💼 Business & Corporate Travel</h3>
            <p className="text-sm font-normal md:text-base">
              Companies use GetTranzport for:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Executive transport</li>
              <li>Scheduled city-to-city travel</li>
              <li>Staff movement</li>
              <li>Invoicing and trip records</li>
              <li>Ideal for professionals and organizations.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🌐 City-to-City Taxi Service Worldwide</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport - Ubiquitous Ride operates across:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Canada</li>
              <li>USA</li>
              <li>UK</li>
              <li>Nigeria</li>
              <li>India</li>
              <li>Africa</li>
              <li>Europe</li>
              <li>Asia</li>
              <li>Middle East</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              One platform for global taxi bookings between cities.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🔐 Safe, Secure & Reliable</h3>
            <p className="text-sm font-normal md:text-base">
              Every GetTranzport booking includes:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Verified drivers</li>
              <li>Booking confirmation</li>
              <li>Customer support</li>
              <li>Trip monitoring</li>
              <li>Secure payments</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Your safety and peace of mind come first.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">❓ City-to-City Taxi FAQs</h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">- Can I book a taxi to another city online?</h4>
                <p className="text-sm font-normal md:text-base ml-4">
                  Yes — simply enter your cities and confirm your ride.
                </p>
              </div>
              <div>
                <h4 className="text-base font-bold">- Do I see the price before booking?</h4>
                <p className="text-sm font-normal md:text-base ml-4">
                  Yes — your fare is shown before you confirm.
                </p>
              </div>
              <div>
                <h4 className="text-base font-bold">- Can I book in advance?</h4>
                <p className="text-sm font-normal md:text-base ml-4">
                  Yes — schedule rides anytime.
                </p>
              </div>
              <div>
                <h4 className="text-base font-bold">- Do you operate internationally?</h4>
                <p className="text-sm font-normal md:text-base ml-4">
                  Yes — we provide global coverage.
                </p>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🚀 Book Your Taxi Ride to Any City</h3>
            <p className="text-sm font-normal md:text-base">
              Avoid uncertainty, surge pricing, and unreliable drivers.
            </p>
            <p className="text-sm font-normal md:text-base">
              Book your city-to-city taxi online with GetTranzport today.
            </p>
            <p className="text-sm font-normal md:text-base">
              <Link href="/book-ride" className="text-blue-600 hover:underline">
                👉 Click here to start your booking
              </Link>
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}
