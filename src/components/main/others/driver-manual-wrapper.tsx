import Link from "next/link";

const moduleAnchors = [
  { id: "login", label: "Login & Account Access" },
  { id: "driver-home", label: "Driver Home – Requests & Offers" },
  { id: "ride-lifecycle", label: "Ride Lifecycle" },
  { id: "communication", label: "Communication" },
  { id: "earnings", label: "Earnings & Payouts" },
  { id: "vehicle-config", label: "Vehicle & Service Configuration" },
  { id: "documents", label: "Documents & Verification" },
  { id: "pickup-area", label: "Pickup Area Logic" },
  { id: "notifications", label: "Notifications Control" },
  { id: "reviews", label: "Reviews & Performance" },
  { id: "carrier", label: "Carrier / Fleet Management" },
  { id: "settings", label: "Personal Info & Settings" },
] as const;

export default function DriverManualWrapper() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-8">
          <header className="col-start gap-3">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
              GetTranzport Driver Web & Mobile Apps
            </h1>
            <p className="text-Grey-600 text-base font-medium md:text-lg">
              Detailed operational tutorial — button-to-button guide for
              drivers.
            </p>
          </header>

          <nav
            className="col-start border-Grey-200 bg-Grey-25 gap-3 rounded-xl border p-6"
            aria-label="Table of contents"
          >
            <h2 className="text-lg font-bold">Contents</h2>
            <ol className="col-start gap-2 text-sm md:text-base">
              {moduleAnchors.map((item, i) => (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    className="text-Grey-700 hover:text-Secondary-900 hover:underline"
                  >
                    Module {i + 1}: {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <article className="col-start gap-10">
            {/* MODULE 1 */}
            <section id="login" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 1: Login & Account Access
              </h2>
              <p className="text-sm font-normal md:text-base">
                GetTranzport uses a single authentication flow for both new
                driver sign-up and existing driver login. The same login/OTP
                screens apply to each.
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Login methods</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>Continue with Google Account</li>
                  <li>Continue with Email Address</li>
                  <li>Continue with Phone Number</li>
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Steps</h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  <li>Open the GetTranzport Driver Web App or Mobile App</li>
                  <li>Select one login method (Google, Email, or Phone)</li>
                  <li>Enter the required credential</li>
                  <li>Click &quot;Request Login Code&quot;</li>
                  <li>Enter the 6-digit OTP sent to you</li>
                  <li>Click &quot;Verify&quot;</li>
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">System behaviour</h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>
                    If the credential is new → a driver account is automatically
                    created
                  </li>
                  <li>
                    If the credential already exists → you are logged into the
                    existing account
                  </li>
                  <li>No password is created or stored</li>
                </ul>
              </div>
            </section>

            {/* MODULE 2 */}
            <section id="driver-home" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 2: Driver Home – Requests & Offers
              </h2>
              <p className="text-sm font-normal md:text-base">
                Driver Home is organised by tabs and ride type filters: Ride/Km,
                Ride/Hr, and Delivery/Kg.
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Tabs</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>
                    <strong>New Requests</strong> — All passenger ride or
                    delivery requests whose pickup locations fall within your
                    geographical radius
                  </li>
                  <li>
                    <strong>My Offers</strong> — All ride requests where you
                    have already submitted a fare price; awaiting passenger
                    selection
                  </li>
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">
                  New Requests – your actions
                </h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  <li>Review request details</li>
                  <li>Click &quot;Offer Price&quot;</li>
                  <li>Enter fare amount</li>
                  <li>Submit offer</li>
                </ol>
                <p className="mt-2 text-sm font-normal md:text-base">
                  After you submit, the request moves from &quot;New
                  Requests&quot; to &quot;My Offers&quot;.
                </p>
              </div>
            </section>

            {/* MODULE 3 */}
            <section
              id="ride-lifecycle"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 3: Ride Lifecycle
              </h2>
              <div className="col-start gap-4">
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Scheduled Rides</h3>
                  <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                    <li>Passenger selects a driver and completes payment</li>
                    <li>
                      Ride moves from &quot;My Offers&quot; to &quot;Scheduled
                      Rides&quot;
                    </li>
                    <li>
                      Driver and passenger are connected via in-app call and
                      chat (free)
                    </li>
                  </ul>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Confirmed Rides</h3>
                  <p className="text-sm font-normal md:text-base">
                    Ride is confirmed immediately after payment. Payment
                    methods: Stripe (card) or PayPal (PayPal account login).
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">In Progress</h3>
                  <p className="text-sm font-normal md:text-base">
                    When you start driving the passenger to the booked
                    destination, the ride status changes to &quot;In
                    Progress&quot;.
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Completed Rides</h3>
                  <p className="text-sm font-normal md:text-base">
                    A ride moves to &quot;Completed Rides&quot; when the
                    passenger reaches the booked destination, or when the ride
                    is cancelled before the scheduled date/time. Completed Rides
                    also serve as record and tracing.
                  </p>
                </div>
              </div>
            </section>

            {/* MODULE 4 */}
            <section
              id="communication"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 4: Communication
              </h2>
              <p className="text-sm font-normal md:text-base">
                Communication begins only after passenger payment.
              </p>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>
                  <strong>In-app Call</strong> — Voice calls within the app
                </li>
                <li>
                  <strong>In-app Chat Messenger</strong> — Text messaging within
                  the app
                </li>
              </ul>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">Rules</h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>Communication is free of charge</li>
                  <li>No personal phone numbers are required or encouraged</li>
                </ul>
              </div>
            </section>

            {/* MODULE 5 */}
            <section id="earnings" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 5: Earnings & Payouts
              </h2>
              <div className="col-start gap-4">
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Earnings</h3>
                  <p className="text-sm font-normal md:text-base">
                    You earn <strong>70.01%</strong> of the stated fare price
                    per ride. GetTranzport retains 29.99% for maintenance and
                    operational costs.
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Pending Earnings</h3>
                  <p className="text-sm font-normal md:text-base">
                    Earnings that have accumulated but not yet been paid. They
                    are paid during the weekly payout cycle.
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Payout methods</h3>
                  <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                    <li>PayPal Account</li>
                    <li>Payoneer Account</li>
                  </ul>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">History</h3>
                  <p className="text-sm font-normal md:text-base">
                    Shows payout dates, amounts paid, and the payment method
                    used.
                  </p>
                </div>
              </div>
            </section>

            {/* MODULE 6 */}
            <section
              id="vehicle-config"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 6: Vehicle & Service Configuration
              </h2>
              <div className="col-start gap-4">
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Vehicles</h3>
                  <p className="text-sm font-normal md:text-base">
                    Drivers or carriers may register more than one vehicle.
                    Required vehicle images:
                  </p>
                  <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                    <li>Front view (plate visible)</li>
                    <li>Back view (plate visible)</li>
                    <li>Left-side view</li>
                    <li>Right-side view</li>
                  </ul>
                  <p className="text-sm font-normal md:text-base">
                    Blurred or unclear images will not be verified.
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Capacity icons</h3>
                  <p className="text-sm font-normal md:text-base">
                    Represent actual seating or load capacity. Select only
                    realistic capacities (e.g. a 4-passenger vehicle cannot be
                    selected as Minibus or Bus).
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Vehicle type toggles</h3>
                  <p className="text-sm font-normal md:text-base">
                    These represent the service category you can offer.
                    Available types:
                  </p>
                  <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                    <li>
                      Economy • Comfort • Premium VIP • Business • SUV • Van •
                      Minibus • Bus • Delivery
                    </li>
                  </ul>
                  <div className="col-start mt-2 gap-1 text-sm font-normal md:text-base">
                    <p>
                      <strong>Toggle ON</strong> → You receive requests for that
                      vehicle type.
                    </p>
                    <p>
                      <strong>Toggle OFF</strong> → No requests for that vehicle
                      type.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* MODULE 7 */}
            <section id="documents" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 7: Documents & Verification
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>
                  Upload all required documents; no blurred or unclear documents
                  are accepted.
                </li>
                <li>
                  <strong>Verified status</strong> means documents have been
                  reviewed and approved by the GetTranzport support team.
                </li>
              </ul>
            </section>

            {/* MODULE 8 */}
            <section id="pickup-area" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 8: Pickup Area Logic
              </h2>
              <p className="text-sm font-normal md:text-base">
                <strong>Preferred pickup countries and provinces/states</strong>{" "}
                determine the geographical radius of your operation.
              </p>
              <p className="text-sm font-normal md:text-base">
                Example: If you select Canada + Ontario, you receive requests
                only within Ontario.
              </p>
            </section>

            {/* MODULE 9 */}
            <section
              id="notifications"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 9: Notifications Control
              </h2>
              <p className="text-sm font-normal md:text-base">
                Keep all notification toggles <strong>ON</strong> at all times.
              </p>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>ON → You receive real-time ride alerts</li>
                <li>OFF → You may miss ride requests and updates</li>
              </ul>
            </section>

            {/* MODULE 10 */}
            <section id="reviews" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 10: Reviews & Performance
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>
                  <strong>Reviews</strong> — Passenger feedback on driving
                  behaviour and attitude
                </li>
                <li>
                  <strong>Ratings</strong> — Calculated from star ratings; they
                  affect your visibility, trust, and ride opportunities
                </li>
              </ul>
            </section>

            {/* MODULE 11 */}
            <section id="carrier" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 11: Carrier / Fleet Management
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>
                  <strong>Carrier</strong> — Legal entity or individual managing
                  multiple drivers (sole proprietor, partnership, or
                  incorporated company)
                </li>
                <li>
                  <strong>Driver</strong> — Individual with approved vehicle and
                  verified documents
                </li>
                <li>
                  <strong>Drivers under me</strong> — Applies when a carrier or
                  driver manages other drivers under one account
                </li>
              </ul>
            </section>

            {/* MODULE 12 */}
            <section id="settings" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 12: Personal Info & Settings
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>
                  <strong>Profile maintenance</strong> — Personal and corporate
                  information can be updated; all data and documents are
                  securely encrypted
                </li>
                <li>
                  <strong>Other settings</strong> — Logout, app version display
                </li>
              </ul>
            </section>
          </article>

          <footer className="col-start border-Grey-200 gap-2 border-t pt-6">
            <p className="text-Grey-600 text-sm font-medium">
              End of Driver Manual. For support, visit{" "}
              <Link href="/support" className="text-blue-600 hover:underline">
                GetTranzport Support
              </Link>
              .
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}
