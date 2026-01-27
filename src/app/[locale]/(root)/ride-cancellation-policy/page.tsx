import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ride Cancellation, No-Show & Compensation Policy",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            GETTRANZPORT.COM — RIDE CANCELLATION, NO-SHOW & COMPENSATION POLICY
            GUIDELINES
          </h1>
          <p className="text-lg font-normal">
            (For Passengers and Drivers)
          </p>
          <div className="col-start gap-1 text-sm md:text-base">
            <p>
              <strong>Effective Date:</strong> December, 2025
            </p>
            <p>
              <strong>Version:</strong> 2.0.1
            </p>
            <p>
              <strong>Region:</strong> Global (local laws may apply)
            </p>
          </div>

          {/* 1. PURPOSE */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">1) PURPOSE</h3>
            <p className="text-sm font-normal md:text-base">
              This policy explains:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>When cancellations are free vs. fee-based</li>
              <li>No-show rules (passenger or driver)</li>
              <li>How fees are split (apportioned) between Driver and GetTranzport</li>
              <li>Penalties for repeated cancellations and misuse</li>
              <li>Refund and dispute rules</li>
            </ul>
          </div>

          {/* 2. DEFINITIONS */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">2) DEFINITIONS</h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                <strong>&quot;Cancellation&quot;:</strong> Ending a ride request
                before trip completion.
              </li>
              <li>
                <strong>&quot;Grace Period&quot;:</strong> A short time after
                matching where cancellation is free.
              </li>
              <li>
                <strong>&quot;Driver En-Route&quot;:</strong> Driver is moving
                toward pickup after accepting.
              </li>
              <li>
                <strong>&quot;Arrival&quot;:</strong> Driver taps &quot;Arrived&quot;
                in the app or system marks arrival by GPS geofence.
              </li>
              <li>
                <strong>&quot;Wait Time&quot;:</strong> Time after arrival while
                driver waits for passenger.
              </li>
              <li>
                <strong>&quot;No-Show (Passenger)&quot;:</strong> Passenger does
                not appear within the stated wait time or cannot be reached.
              </li>
              <li>
                <strong>&quot;No-Show (Driver)&quot;:</strong> Driver accepts but
                fails to arrive within reasonable time, or abandons pickup without
                valid reason.
              </li>
              <li>
                <strong>&quot;Allowed Cancellation Window&quot;:</strong> Time when
                cancellation is free or low-fee, depending on ride type.
              </li>
            </ul>
          </div>

          {/* 3. RIDE TYPES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              3) RIDE TYPES (THIS POLICY APPLIES DIFFERENTLY)
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>A) On-Demand (ASAP) Rides</li>
              <li>B) Scheduled / Reserved Rides (Booked ahead)</li>
              <li>
                C) Long-Distance / Intercity Rides (High time/distance commitment)
              </li>
              <li>
                D) Premium Vehicle / Special Service (e.g., XL, luxury, wheelchair
                access where available)
              </li>
            </ul>
          </div>

          {/* 4. GENERAL RULES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              4) GENERAL RULES (APPLY TO ALL RIDE TYPES)
            </h3>
            <h4 className="text-base font-semibold">4.1 Matching Grace Period</h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Passenger may cancel FREE within the first 2 minutes after a driver
                is assigned.
              </li>
              <li>
                Driver may cancel FREE within the first 2 minutes after accepting (to
                correct mistakes).
              </li>
            </ul>
            <h4 className="text-base font-semibold">4.2 Communication Requirement</h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                If either party is delayed, they should attempt contact through
                in-app call/chat.
              </li>
              <li>Repeated failures to respond may be treated as misuse.</li>
            </ul>
            <h4 className="text-base font-semibold">4.3 Fee Principles</h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Fees exist to compensate wasted driver time and platform costs.
              </li>
              <li>
                Fees depend on (a) time since match, (b) driver travel progress, (c)
                arrival/wait time, and (d) ride type.
              </li>
            </ul>
            <h4 className="text-base font-semibold">4.4 Local Law Overrides</h4>
            <p className="text-sm font-normal md:text-base">
              Where consumer protection or transportation rules require different
              outcomes, local rules apply.
            </p>
          </div>

          {/* 5. PASSENGER CANCELLATION FEES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              5) PASSENGER CANCELLATION FEES & APPORTIONMENT (WHO GETS WHAT)
            </h3>
            <p className="text-sm font-normal md:text-base">
              NOTE: &quot;Fare&quot; below means the estimated trip fare at time of
              cancellation (excluding tips). &quot;Base Fee&quot; is a minimum
              cancellation amount to protect driver time.
            </p>

            <h4 className="text-base font-semibold">
              5.1 ON-DEMAND (ASAP) RIDES — Passenger Cancels
            </h4>
            <p className="text-sm font-semibold md:text-base">
              (1) Within Grace Period (0–2 minutes after driver assigned)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: 0%</li>
              <li>Driver Compensation: 0%</li>
              <li>Platform Fee: 0%</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (2) After Grace Period, BEFORE Driver Arrives
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: MAX(10% of Fare, Base Fee)</li>
              <li>Driver Compensation: 70% of cancellation fee</li>
              <li>GetTranzport Platform Fee: 30% of cancellation fee</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (3) After Driver Arrives (Driver marked &quot;Arrived&quot;), BEFORE
              Wait Time Ends
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: MAX(20% of Fare, Higher Base Fee)</li>
              <li>Driver Compensation: 80% of cancellation fee</li>
              <li>GetTranzport Platform Fee: 20% of cancellation fee</li>
            </ul>

            <h4 className="text-base font-semibold">
              5.2 PASSENGER NO-SHOW (Passenger did not appear)
            </h4>
            <p className="text-sm font-normal md:text-base">
              Passenger is a No-Show if ALL occur:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Driver marked &quot;Arrived&quot; at correct pickup, AND</li>
              <li>Driver waited the required wait time, AND</li>
              <li>Passenger did not show OR could not be reached.</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              Wait Time Thresholds (Default)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Standard rides: 5 minutes</li>
              <li>Premium/Special service: 7 minutes</li>
              <li>Scheduled/Reserved pickups: 7 minutes (unless otherwise stated)</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              No-Show Fee (Passenger)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Fee to Passenger: MAX(30% of Fare, No-Show Base Fee) + any toll/parking
                the driver paid (with receipt if required)
              </li>
              <li>Driver Compensation: 85% of no-show fee</li>
              <li>GetTranzport Platform Fee: 15% of no-show fee</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              Optional Add-On: &quot;Arrival Wait Time&quot; Billing (if enabled in
              your pricing)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                After the first 2 minutes of waiting, a per-minute wait fee may apply.
              </li>
              <li>Apportionment of wait fee: Driver 80% / Platform 20%</li>
            </ul>

            <h4 className="text-base font-semibold">
              5.3 SCHEDULED / RESERVED RIDES — Passenger Cancels
            </h4>
            <p className="text-sm font-normal md:text-base">
              Reason: drivers reserve time and may travel earlier to meet pickup.
            </p>
            <p className="text-sm font-semibold md:text-base">
              (A) Cancel 60+ minutes before scheduled pickup
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: 0% (FREE)</li>
              <li>Driver Compensation: 0%</li>
              <li>Platform Fee: 0%</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (B) Cancel 15–59 minutes before scheduled pickup
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: MAX(15% of Fare, Base Fee)</li>
              <li>Driver Compensation: 75%</li>
              <li>Platform Fee: 25%</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (C) Cancel 0–14 minutes before scheduled pickup OR after driver begins
              en-route
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: MAX(25% of Fare, Higher Base Fee)</li>
              <li>Driver Compensation: 80%</li>
              <li>Platform Fee: 20%</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (D) Scheduled No-Show (Driver arrived and waited)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: MAX(35% of Fare, No-Show Base Fee)</li>
              <li>Driver Compensation: 85%</li>
              <li>Platform Fee: 15%</li>
            </ul>

            <h4 className="text-base font-semibold">
              5.4 LONG-DISTANCE / INTERCITY RIDES — Passenger Cancels
            </h4>
            <p className="text-sm font-semibold md:text-base">
              (A) Cancel 24+ hours before pickup
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: 0% (FREE)</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (B) Cancel 2–24 hours before pickup
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: MAX(20% of Fare, Base Fee)</li>
              <li>Driver Compensation: 80%</li>
              <li>Platform Fee: 20%</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (C) Cancel 0–2 hours before pickup OR driver already en-route
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: MAX(35% of Fare, Higher Base Fee)</li>
              <li>Driver Compensation: 85%</li>
              <li>Platform Fee: 15%</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (D) Long-Distance No-Show
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee to Passenger: MAX(50% of Fare, No-Show Base Fee)</li>
              <li>Driver Compensation: 90%</li>
              <li>Platform Fee: 10%</li>
            </ul>
          </div>

          {/* 6. DRIVER CANCELLATION PENALTIES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              6) DRIVER CANCELLATION PENALTIES & APPORTIONMENT
            </h3>
            <p className="text-sm font-normal md:text-base">
              Drivers should only accept rides they can complete. Penalties protect
              passengers from delays.
            </p>

            <h4 className="text-base font-semibold">
              6.1 ON-DEMAND (ASAP) RIDES — Driver Cancels
            </h4>
            <p className="text-sm font-semibold md:text-base">
              (1) Within Grace Period (0–2 minutes after acceptance)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Penalty: 0%</li>
              <li>Notes: Treated as correction period.</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (2) After Grace Period, BEFORE arriving at pickup
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Passenger Compensation: A rebooking credit or discount
                (platform-funded)
              </li>
              <li>
                Driver Penalty: 5% of estimated fare (or fixed penalty) credited to
                passenger
              </li>
              <li>Platform retains penalty to fund passenger compensation</li>
              <li>
                Driver&apos;s cancellation rate increases (see Section 8)
              </li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (3) After arriving / near pickup, OR repeated late cancellations
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Passenger Compensation: higher rebooking credit</li>
              <li>
                Driver Penalty: 10% of estimated fare (or higher fixed penalty)
              </li>
              <li>Potential temporary suspension if repeated</li>
            </ul>

            <h4 className="text-base font-semibold">
              6.2 SCHEDULED / RESERVED RIDES — Driver Cancels
            </h4>
            <p className="text-sm font-semibold md:text-base">
              (A) Cancel 60+ minutes before pickup
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Penalty: 0% or low (depending on pattern)</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (B) Cancel 15–59 minutes before pickup
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Driver Penalty: 8% of estimated fare (or fixed penalty)
              </li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (C) Cancel 0–14 minutes before pickup OR after en-route
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Driver Penalty: 15% of estimated fare (or fixed penalty)
              </li>
              <li>Passenger Compensation: priority matching + credit</li>
            </ul>

            <h4 className="text-base font-semibold">
              6.3 DRIVER &quot;NO-SHOW&quot; OR ABANDONMENT
            </h4>
            <p className="text-sm font-normal md:text-base">
              Driver is a No-Show if:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Driver accepts, does not arrive within reasonable time, AND
              </li>
              <li>
                Driver is unresponsive OR cancels after excessive delay without valid
                reason.
              </li>
            </ul>
            <p className="text-sm font-semibold md:text-base">Penalties</p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Driver Penalty: 15–25% of estimated fare (severity-based)
              </li>
              <li>Possible account restriction/suspension</li>
              <li>Passenger Compensation: credit + priority support</li>
            </ul>
          </div>

          {/* 7. VALID EXCEPTIONS */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              7) VALID EXCEPTIONS (FEES/PENALTIES MAY BE WAIVED)
            </h3>
            <p className="text-sm font-normal md:text-base">
              Fees or penalties may be reduced/waived when documented:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Safety threats, harassment, discrimination, or illegal requests
              </li>
              <li>
                Road closures, major accidents, extreme weather, emergencies
              </li>
              <li>
                App/dispatch system errors (match errors, GPS failures proven)
              </li>
              <li>
                Passenger accessibility accommodation needs (where applicable)
              </li>
              <li>
                Driver vehicle breakdown (must provide proof, pattern monitored)
              </li>
            </ul>
          </div>

          {/* 8. CANCELLATION RATE */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              8) CANCELLATION RATE, REPEATED MISUSE & ESCALATING CONSEQUENCES
            </h3>
            <h4 className="text-base font-semibold">8.1 PASSENGERS (Misuse Examples)</h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Repeated last-minute cancellations</li>
              <li>Repeated no-shows</li>
              <li>Booking multiple drivers intentionally</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              Consequences (escalating)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Reduced grace period eligibility</li>
              <li>Higher base cancellation/no-show fees</li>
              <li>Temporary booking limits or account review</li>
            </ul>

            <h4 className="text-base font-semibold">8.2 DRIVERS (Misuse Examples)</h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>High cancellation rate after acceptance</li>
              <li>
                &quot;Cherry picking&quot; (accept then cancel to avoid trips)
              </li>
              <li>Abandoning pickups</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              Consequences (escalating)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Reduced trip offers / lower priority</li>
              <li>Penalty increases</li>
              <li>
                Temporary suspension or deactivation after investigation
              </li>
            </ul>
          </div>

          {/* 9. REFUNDS, DISPUTES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">9) REFUNDS, DISPUTES & EVIDENCE</h3>
            <h4 className="text-base font-semibold">
              9.1 Passenger Disputes (Cancellation/No-Show Fees)
            </h4>
            <p className="text-sm font-normal md:text-base">
              Passengers may dispute within 48 hours if:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Driver never arrived or arrived at wrong place</li>
              <li>Passenger was at pickup and can provide proof</li>
              <li>App malfunction prevented contact</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">Evidence may include:</p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>GPS logs, call/chat logs, timestamps, photos (optional)</li>
            </ul>

            <h4 className="text-base font-semibold">9.2 Driver Disputes (Penalties)</h4>
            <p className="text-sm font-normal md:text-base">
              Drivers may dispute within 48 hours if:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Passenger gave wrong pickup / unsafe location</li>
              <li>Passenger behavior/safety concern</li>
              <li>Road closure prevented arrival</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">Evidence may include:</p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>GPS route, app screenshots, support chat records</li>
            </ul>
          </div>

          {/* 10. PAYMENT METHODS */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">10) PAYMENT METHODS & SPECIAL HANDLING</h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Card/Wallet: fees auto-charged.</li>
              <li>
                Cash rides (if enabled): repeated cancellations may require
                pre-authorization, deposit, or restriction.
              </li>
              <li>
                Tips: tips are NOT included in cancellation fee calculations.
              </li>
            </ul>
          </div>

          {/* 11. DEFAULT PERCENTAGES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              11) DEFAULT PERCENTAGES SUMMARY (QUICK VIEW)
            </h3>
            <p className="text-sm font-normal md:text-base">
              Passenger-Caused Fees: Driver share typically higher because time was
              wasted.
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Passenger cancels after grace, before arrival: Driver 70% / Platform
                30%
              </li>
              <li>
                Passenger cancels after arrival: Driver 80% / Platform 20%
              </li>
              <li>Passenger no-show: Driver 85% / Platform 15%</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Driver-Caused Penalties: Platform retains to compensate passenger.
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Driver cancels late: Penalty 5–15% of estimated fare
                (severity-based)
              </li>
              <li>
                Driver no-show/abandonment: 15–25% + account action possible
              </li>
            </ul>
          </div>

          {/* 12. CONFIGURATION NOTES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              12) CONFIGURATION NOTES (ADMIN SETTINGS YOU CAN EDIT)
            </h3>
            <p className="text-sm font-normal md:text-base">
              To adapt by city/country/vehicle class, GetTranzport may set:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Grace Period (default 2 minutes)</li>
              <li>Wait Time thresholds (default 5/7 minutes)</li>
              <li>
                Base Fee / Higher Base Fee / No-Show Base Fee (local currency)
              </li>
              <li>
                Percent ranges per ride type (within this policy&apos;s limits)
              </li>
              <li>
                Long-distance thresholds (e.g., distance &gt; 80 km or fare &gt; local
                threshold)
              </li>
            </ul>
          </div>

          {/* 13. POLICY ACCEPTANCE */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">13) POLICY ACCEPTANCE</h3>
            <p className="text-sm font-normal md:text-base">
              By using GetTranzport.com (Passenger) or driving via GetTranzport
              (Driver), you agree to this policy.
            </p>
            <p className="text-sm font-semibold md:text-base">
              Support Contact: support@GetTranzport.com
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

