import Link from "next/link";

const moduleAnchors = [
  { id: "login", label: "Login & Account Access" },
  { id: "create-request", label: "Create a Ride or Delivery Request" },
  { id: "driver-offers", label: "Driver Offers & Selection" },
  { id: "payment", label: "Payment & Ride Confirmation" },
  { id: "communication", label: "Communication with Driver" },
  { id: "ride-lifecycle", label: "Ride Lifecycle (Passenger View)" },
  { id: "ratings", label: "Ratings & Reviews" },
  { id: "payments-receipts", label: "Payments & Receipts" },
  { id: "notifications", label: "Notifications" },
  { id: "profile", label: "Profile & Settings" },
] as const;

export default function PassengerManualWrapper() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-8">
          <header className="col-start gap-3">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
              GetTranzport Passenger Web & Mobile Apps
            </h1>
            <p className="text-Grey-600 text-base font-medium md:text-lg">
              Detailed operational tutorial — button-to-button guide for
              passengers.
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
                passenger sign-up and existing passenger login. The same
                login/OTP screens apply to each.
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
                  <li>Open the GetTranzport Web App or Mobile App</li>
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
                    If the credential is new → a passenger account is
                    automatically created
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
            <section
              id="create-request"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 2: Create a Ride or Delivery Request
              </h2>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Ride types available</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>Ride / Km (distance-based rides)</li>
                  <li>Ride / Hr (hourly rides)</li>
                  <li>Delivery / Kg (parcel delivery)</li>
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Your actions</h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  <li>Select ride type (Ride/Km, Ride/Hr, or Delivery/Kg)</li>
                  <li>Enter pickup location</li>
                  <li>Enter drop-off location</li>
                  <li>Select pickup date and time</li>
                  <li>Select number of passengers or parcel weight</li>
                  <li>Select preferred vehicle type (if applicable)</li>
                  <li>Submit ride or delivery request</li>
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">What happens next</h4>
                <p className="text-sm font-normal md:text-base">
                  Your request is broadcast to drivers whose pickup area matches
                  the request location, vehicle type matches the request, and
                  availability is active.
                </p>
              </div>
            </section>

            {/* MODULE 3 */}
            <section
              id="driver-offers"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 3: Driver Offers & Selection
              </h2>
              <p className="text-sm font-normal md:text-base">
                After you submit a request, multiple drivers may submit fare
                offers. Each offer shows driver name, vehicle details, vehicle
                type, and the offered fare price.
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Your actions</h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  <li>Review all driver offers carefully</li>
                  <li>Compare price, vehicle type, and driver profile</li>
                  <li>Select one preferred driver</li>
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">What happens next</h4>
                <p className="text-sm font-normal md:text-base">
                  The selected driver moves into Scheduled Ride. Other driver
                  offers are automatically closed.
                </p>
              </div>
            </section>

            {/* MODULE 4 */}
            <section id="payment" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 4: Payment & Ride Confirmation
              </h2>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Payment methods</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>Stripe (card payment)</li>
                  <li>PayPal (PayPal account login)</li>
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Your actions</h3>
                <ol className="ml-4 list-inside list-decimal text-sm font-normal md:text-base">
                  <li>Confirm selected driver</li>
                  <li>Proceed to payment</li>
                  <li>Complete payment using Stripe or PayPal</li>
                </ol>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">After payment</h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>
                    Payment confirmation instantly confirms the ride and locks
                    ride details
                  </li>
                  <li>In-app call and chat are activated</li>
                  <li>
                    Ride status becomes &quot;Confirmed&quot; immediately after
                    successful payment
                  </li>
                </ul>
              </div>
            </section>

            {/* MODULE 5 */}
            <section
              id="communication"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 5: Communication with Driver
              </h2>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Channels</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>In-app Call</li>
                  <li>In-app Chat Messenger</li>
                </ul>
              </div>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Rules</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>Communication becomes available only after payment</li>
                  <li>
                    All calls and chats are free of charge, secure, and logged
                    for safety and support
                  </li>
                </ul>
              </div>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <h4 className="text-base font-bold">Best practice</h4>
                <p className="text-sm font-normal md:text-base">
                  Use chat for pickup confirmations; use call for urgent
                  coordination.
                </p>
              </div>
            </section>

            {/* MODULE 6 */}
            <section
              id="ride-lifecycle"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 6: Ride Lifecycle (Passenger View)
              </h2>
              <div className="col-start gap-4">
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Scheduled Ride</h3>
                  <p className="text-sm font-normal md:text-base">
                    Ride is booked and confirmed; awaiting pickup time.
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">In Progress</h3>
                  <p className="text-sm font-normal md:text-base">
                    Ride status changes to &quot;In Progress&quot; when the
                    driver starts the trip. You can track ride progress.
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Completed Ride</h3>
                  <p className="text-sm font-normal md:text-base">
                    Ride completes when you reach the booked destination. It
                    moves to Completed Rides history.
                  </p>
                </div>
                <div className="col-start gap-2">
                  <h3 className="text-lg font-bold">Cancelled Ride</h3>
                  <p className="text-sm font-normal md:text-base">
                    Any ride cancelled before the scheduled time appears in
                    Completed Rides for record purposes.
                  </p>
                </div>
              </div>
            </section>

            {/* MODULE 7 */}
            <section id="ratings" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 7: Ratings & Reviews
              </h2>
              <p className="text-sm font-normal md:text-base">
                After ride completion, you are prompted to rate the driver using
                star ratings and leave optional written feedback.
              </p>
              <p className="text-sm font-normal md:text-base">
                Ratings affect the driver&apos;s performance score; your
                feedback helps improve service quality.
              </p>
            </section>

            {/* MODULE 8 */}
            <section
              id="payments-receipts"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 8: Payments & Receipts
              </h2>
              <p className="text-sm font-normal md:text-base">
                You can view completed payments, ride receipts, and the payment
                method used.
              </p>
              <div className="col-start gap-2">
                <h3 className="text-lg font-bold">Receipts include</h3>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>Pickup and drop-off details</li>
                  <li>Fare paid</li>
                  <li>Date and time</li>
                  <li>Payment reference</li>
                </ul>
              </div>
            </section>

            {/* MODULE 9 */}
            <section
              id="notifications"
              className="col-start scroll-mt-24 gap-4"
            >
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 9: Notifications
              </h2>
              <p className="text-sm font-normal md:text-base">
                Notification alerts include driver offers received, ride
                confirmation, driver arrival updates, and ride completion
                alerts.
              </p>
              <div className="col-start bg-Grey-25 gap-2 rounded-lg p-4">
                <p className="text-sm font-normal md:text-base">
                  <strong>Keep notifications ON</strong> to avoid missing
                  updates.
                </p>
              </div>
            </section>

            {/* MODULE 10 */}
            <section id="profile" className="col-start scroll-mt-24 gap-4">
              <h2 className="border-Grey-200 border-b pb-2 text-2xl font-bold md:text-3xl">
                Module 10: Profile & Settings
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>
                  <strong>Profile management</strong> — Update personal
                  information and contact details. All passenger data is
                  securely encrypted.
                </li>
                <li>
                  <strong>Other options</strong> — Logout, app version display
                </li>
              </ul>
            </section>

            {/* IMPORTANT NOTES */}
            <section className="col-start border-Grey-200 bg-Grey-25 scroll-mt-24 gap-4 rounded-xl border p-6">
              <h2 className="text-xl font-bold md:text-2xl">
                Important Passenger Notes
              </h2>
              <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                <li>Always review driver offers carefully before selection</li>
                <li>Ensure payment is completed to confirm your ride</li>
                <li>Use in-app communication for safety</li>
                <li>Provide honest ratings after each ride</li>
              </ul>
            </section>
          </article>

          <footer className="col-start border-Grey-200 gap-2 border-t pt-6">
            <p className="text-Grey-600 text-sm font-medium">
              End of Passenger Manual. For support, visit{" "}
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
