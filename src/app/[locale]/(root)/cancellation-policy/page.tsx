import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancellation Policy",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            GetTranzport.com – Cancellation Policy (Drivers & Passengers)
          </h1>
          <p className="text-lg font-normal">
            Last Updated in December, 2025.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">1. INTRODUCTION</h3>
            <p className="text-sm font-normal md:text-base">
              This Cancellation Policy outlines the conditions, responsibilities, and entitlements for both drivers and passengers on GetTranzport.com, a global long‑distance ride‑hiring platform. The policy ensures fairness, transparency, and consistent service quality across all countries and cities where the platform operates.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">2. GENERAL PRINCIPLES</h3>
            <p className="text-sm font-normal md:text-base">
              - GetTranzport.com operates a private‑sector‑driven marketplace model where drivers set their own prices.
              <br />
              - Cancellations affect both time and earning opportunities; therefore, this policy protects both drivers and passengers.
              <br />
              - All users (drivers and passengers) must comply with this policy regardless of country, currency, or language.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">3. PASSENGER CANCELLATION POLICY</h3>
            <p className="text-sm font-normal md:text-base">
              The following rules apply to all passengers using GetTranzport.com:
            </p>
            <h4 className="text-base font-semibold">3.1 Free Cancellation Window</h4>
            <p className="text-sm font-normal md:text-base">
              - Passengers may cancel a ride at no cost if cancellation occurs *within 5 minutes* of booking, provided no driver has already started traveling toward the pickup location.
              <br />
              - If a driver has begun the journey to the pickup point, cancellation fees may apply regardless of the 5‑minute window.
            </p>
            <h4 className="text-base font-semibold">3.2 Cancellation After Driver Acceptance</h4>
            <p className="text-sm font-normal md:text-base">
              - If the passenger cancels *after 5 minutes* of booking and the driver has accepted, a cancellation fee will apply.
              <br />
              - Cancellation fees compensate drivers for time, distance traveled, and opportunity loss.
              <br />
              - Fee calculation is based on the driver’s rate and local operational cost standards.
            </p>
            <h4 className="text-base font-semibold">3.3 No‑Show Cancellation</h4>
            <p className="text-sm font-normal md:text-base">
              - A ride is marked as a Passenger No‑Show when the driver arrives at the pickup location and waits *15 minutes* without the passenger coming out.
              <br />
              - The driver must attempt to contact the passenger through the platform.
              <br />
              - After 15 minutes, the driver may cancel and receive the full cancellation fee.
            </p>
            <h4 className="text-base font-semibold">3.4 Repeated Passenger Cancellations</h4>
            <p className="text-sm font-normal md:text-base">
              - Frequent cancellations harm marketplace fairness.
              <br />
              - Passengers with repeated cancellations may receive warnings, temporary suspension, or permanent account review.
            </p>
            <h4 className="text-base font-semibold">3.5 Passenger‑Initiated Cancellations Due to Driver Delay</h4>
            <p className="text-sm font-normal md:text-base">
              - If the driver’s arrival time exceeds *20 minutes* beyond the agreed pickup time, the passenger may cancel without penalty.
              <br />
              - No cancellation fee will apply, and the system may reassign a new driver upon request.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">4. DRIVER CANCELLATION POLICY</h3>
            <p className="text-sm font-normal md:text-base">
              These rules ensure reliability and professionalism across all countries where GetTranzport.com operates.
            </p>
            <h4 className="text-base font-semibold">4.1 Accepting a Ride</h4>
            <p className="text-sm font-normal md:text-base">
              - Once a driver accepts a ride request, they are obligated to complete it.
              <br />
              - Cancellations should occur only for valid reasons listed in Section 4.3.
            </p>
            <h4 className="text-base font-semibold">4.2 Free Driver Cancellations</h4>
            <p className="text-sm font-normal md:text-base">
              - Drivers may cancel without penalty *within 3 minutes* of accepting a ride if they have not yet started traveling to the pickup location.
            </p>
            <h4 className="text-base font-semibold">4.3 Valid Reasons for Driver Cancellation</h4>
            <p className="text-sm font-normal md:text-base">
              - Severe vehicle breakdown.
              <br />
              - Medical emergency or personal safety concern.
              <br />
              - Incorrect passenger details making the trip impossible.
              <br />
              - Passenger misconduct, verbal abuse, or illegal requests.
              <br />
              - Weather or road conditions that make the trip unsafe.
              <br />
              - Pickup location is inaccessible or in a restricted/security‑sensitive area.
            </p>
            <h4 className="text-base font-semibold">4.4 Penalties for Driver‑Fault Cancellations</h4>
            <p className="text-sm font-normal md:text-base">
              - Cancellation after 3 minutes without a valid reason may lead to:
              <br />
              - Reduced driver reliability score
              <br />
              - Temporary suspension
              <br />
              - Permanent removal after repeated violations
              <br />
              - Drivers are expected to manage time, fuel, and availability before accepting rides.
            </p>
            <h4 className="text-base font-semibold">4.5 Driver No‑Show</h4>
            <p className="text-sm font-normal md:text-base">
              - A Driver No‑Show occurs when the driver fails to arrive at the pickup location.
              <br />
              - Passengers may cancel without penalty.
              <br />
              - The driver may face disciplinary actions depending on frequency.
            </p>
            <h4 className="text-base font-semibold">4.6 Driver Delay Allowance</h4>
            <p className="text-sm font-normal md:text-base">
              - Drivers must arrive within *10 minutes* of the estimated arrival time.
              <br />
              - Excessive delays without valid reason may allow the passenger to cancel and avoid fees.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">5. REFUND AND FEE STRUCTURE.</h3>
            <p className="text-sm font-normal md:text-base">
              All fees are calculated in the local currency where the trip was booked.
            </p>
            <h4 className="text-base font-semibold">5.1 Passenger Refunds</h4>
            <p className="text-sm font-normal md:text-base">
              - Refunds apply when a cancellation is due to driver delay, driver misconduct, or system error.
              <br />
              - Refunds are processed instantly or within 3–7 business days depending on payment provider.
            </p>
            <h4 className="text-base font-semibold">5.2 Driver Compensation</h4>
            <p className="text-sm font-normal md:text-base">
              - Drivers receive cancellation compensation when passengers cancel late or fail to show up.
              <br />
              - Compensation varies by country, distance already traveled, and the driver’s pricing settings.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">6. SAFETY-RELATED CANCELLATIONS</h3>
            <p className="text-sm font-normal md:text-base">
              Safety is a global priority. Either party may cancel a ride immediately without penalty when safety is threatened.
              <br />
              - Suspicious behavior
              <br />
              - Threats or harassment
              <br />
              - Dangerous driving conditions
              <br />
              - Requests involving illegal activities.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">7. MARKETPLACE INTEGRITY</h3>
            <p className="text-sm font-normal md:text-base">
              - GetTranzport.com monitors cancellation patterns to maintain a fair global marketplace.
              <br />
              - Accounts may undergo investigation if unusual activity is detected.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">8. FINAL PROVISIONS</h3>
            <p className="text-sm font-normal md:text-base">
              - GetTranzport.com reserves the right to update this policy as global operations expand.
              <br />
              - Users will be notified of major updates in-app and via email.
              <br />
              - Continued use of the platform means acceptance of the updated terms.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
