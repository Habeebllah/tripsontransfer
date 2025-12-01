import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Operations Articles",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            OPERATIONS ARTICLES.
          </h1>
          <h2 className="text-lg font-bold md:text-xl">
            ARTICLE 1: SERVICE DEFINITION & SCOPE OF OPERATIONS
          </h2>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">1.1 About the Platform</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport.com is a digital marketplace connecting passengers
              with licensed, verified long-distance drivers for intercity,
              airport, and regional transport.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              1.2 Nature of Service (Updated)
            </h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport.com provides a comprehensive suite of long-distance
              transport services through a technology-driven marketplace:
            </p>
          </div>
          <ul className="col-start list-disc gap-1 pl-4 md:pl-6">
            <li className="text-sm font-normal md:text-base">
              <strong>Instant-Response Ride-Hiring Booking –</strong> Enables
              immediate booking and real-time matching with available drivers
              for urgent or time-sensitive trips.
            </li>
            <li className="text-sm font-normal md:text-base">
              <strong>Pre-Booked Long-Distance Rides –</strong> Schedule trips
              hours or days in advance.
            </li>
            <li className="text-sm font-normal md:text-base">
              <strong>Airport Transfer Services –</strong> Door-to-door airport
              pickups with additional waiting time.
            </li>
            <li className="text-sm font-normal md:text-base">
              <strong>Chauffeur & Executive Services –</strong> Premium and
              corporate travel arrangements.
            </li>
            <li className="text-sm font-normal md:text-base">
              <strong>Shared Long-Distance Rides –</strong> Carpool options to
              reduce cost.
            </li>
            <li className="text-sm font-normal md:text-base">
              <strong>Interstate & Cross-Border Travel –</strong> Where legally
              permissible.
            </li>
            <li className="text-sm font-normal md:text-base">
              <strong>Luggage, Parcel, and Light Cargo Transport –</strong> For
              approved items.
            </li>
          </ul>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ARTICLE 2: PASSENGER RESPONSIBILITIES
            </h3>
            <p className="text-sm font-normal md:text-base">
              Passengers must provide accurate trip details, follow safety
              rules, respect the driver and vehicle, and avoid prohibited
              conduct such as abuse, intoxication, or illegal transport
              requests.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ARTICLE 3: DRIVER RESPONSIBILITIES
            </h3>
            <p className="text-sm font-normal md:text-base">
              Drivers must maintain valid licenses, keep vehicles clean and
              safe, arrive on time, avoid unsafe driving, and provide
              professional service. Unacceptable conduct includes harassment,
              price renegotiation, reckless driving, and discrimination.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 4: BOOKING PROCESS</h3>
            <p className="text-sm font-normal md:text-base">
              Includes instant bookings, scheduled bookings, shared rides,
              airport requests, and corporate bookings. Bookings are confirmed
              upon driver acceptance.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ARTICLE 5: PRICING, FEES & PAYMENTS
            </h3>
            <p className="text-sm font-normal md:text-base">
              Fares are determined between passengers and drivers. May include
              base rate, distance, time, tolls, luggage fees, and night
              surcharges. Payments may be card, wallet, or corporate billing.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ARTICLE 6: WAITING TIME & DELDELAYS
            </h3>
            <p className="text-sm font-normal md:text-base">
              Drivers allow 15 minutes free waiting for city pickups and 60
              minutes for airport pickups. Excess waiting may incur fees.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ARTICLE 7: CANCELLATION & REFUNDS
            </h3>
            <p className="text-sm font-normal md:text-base">
              Passenger and driver cancellation policies apply. Passenger
              no-shows are non-refundable. Driver no-shows result in penalties.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 8: SAFETY & SECURITY</h3>
            <p className="text-sm font-normal md:text-base">
              Includes driver verification, vehicle inspections, GPS tracking,
              and emergency protocols.{" "}
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 9: VEHICLE STANDARDS</h3>
            <p className="text-sm font-normal md:text-base">
              Vehicles must be clean, insured, and roadworthy. Accepted types
              include sedans, SUVs, vans, and executive vehicles.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 10: LUGGAGE RULES</h3>
            <p className="text-sm font-normal md:text-base">
              Passengers must declare luggage accurately. Hazardous or illegal
              items are prohibited.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 11: RATING SYSTEM</h3>
            <p className="text-sm font-normal md:text-base">
              Both drivers and passengers are rated based on professionalism,
              safety, and communication.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ARTICLE 12: DISPUTE RESOLUTION
            </h3>
            <p className="text-sm font-normal md:text-base">
              Disputes may be submitted within 48 hours and are handled using
              GPS logs, chat records, and evidence review.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 13: DATA PRIVACY</h3>
            <p className="text-sm font-normal md:text-base">
              User data is encrypted and protected. Contact details are shared
              only for trip execution.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 14: FORCE MAJEURE</h3>
            <p className="text-sm font-normal md:text-base">
              Covers natural disasters, severe weather, road closures, and
              emergencies.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 15: PLATFORM RIGHTS</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport may suspend users or drivers for fraud, repeated
              cancellations, safety violations, or illegal activities.
            </p>
          </div>
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">ARTICLE 16: POLICY UPDATES</h3>
            <p className="text-sm font-normal md:text-base">
              The platform may revise terms at any time. Continued use implies
              acceptance.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
