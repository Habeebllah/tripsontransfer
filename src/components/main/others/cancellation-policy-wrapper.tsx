export default function CancellationPolicyWrapper() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            GetTranzport – Ride Cancellation & No-Show POLICY
          </h1>
          <p className="text-lg font-normal">
            with Respective Penalties & Compensation GUIDELINES
          </p>
          <p className="text-lg font-normal">(For Passengers and Drivers)</p>
          <div className="col-start gap-1 text-sm md:text-base">
            <p>
              <strong>Effective Date:</strong> December 2025
            </p>
            <p>
              <strong>Version:</strong> Global Master Policy v3.0
            </p>
            <p>
              <strong>Region:</strong> Global (Subject to Local Laws &
              Regulations)
            </p>
          </div>

          {/* 1. PURPOSE & SCOPE */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              1. PURPOSE & SCOPE
              <br />
              ────────────────────────────────────────────
            </h3>
            <p className="text-sm font-normal md:text-base">
              This policy establishes clear, fair, and globally applicable rules
              governing:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Passenger and driver cancellations</li>
              <li>Passenger and driver no-shows</li>
              <li>Airport pickup-specific rules</li>
              <li>Compensation and penalty apportionment</li>
              <li>Repeated misuse and escalation measures</li>
              <li>Refunds, disputes, and safety-based exceptions</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              This policy applies to ALL ride types and ALL countries where
              GetTranzport operates.
            </p>
          </div>

          {/* 2. DEFINITIONS */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              2. DEFINITIONS
              <br />
              ────────────────────────────────────────────
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                <strong>&quot;Cancellation&quot;:</strong> Ending a ride before
                trip commencement.
              </li>
              <li>
                <strong>&quot;Grace Period&quot;:</strong> Short window after
                booking/acceptance where cancellation is free.
              </li>
              <li>
                <strong>&quot;Driver En-Route&quot;:</strong> Driver has started
                moving toward pickup location.
              </li>
              <li>
                <strong>&quot;Arrival&quot;:</strong> Driver marks
                &quot;Arrived&quot; or system confirms via GPS geofence.
              </li>
              <li>
                <strong>&quot;Wait Time&quot;:</strong> Time driver waits after
                arrival.
              </li>
              <li>
                <strong>&quot;Passenger No-Show&quot;:</strong> Passenger fails
                to appear or respond within approved wait time.
              </li>
              <li>
                <strong>&quot;Driver No-Show&quot;:</strong> Driver accepts but
                fails to arrive or abandons pickup.
              </li>
              <li>
                <strong>&quot;Scheduled Ride&quot;:</strong> Ride booked in
                advance.
              </li>
              <li>
                <strong>&quot;Long-Distance Ride&quot;:</strong> Intercity or
                high-distance/high-fare trip.
              </li>
              <li>
                <strong>&quot;Airport Pickup&quot;:</strong> Any pickup at an
                airport terminal, arrival zone, or designated airport pickup
                area.
              </li>
            </ul>
          </div>

          {/* 3. RIDE CATEGORIES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              3. RIDE CATEGORIES
              <br />
              ────────────────────────────────────────────
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>A) On-Demand (ASAP) Rides</li>
              <li>B) Scheduled / Reserved Rides</li>
              <li>C) Long-Distance / Intercity Rides</li>
              <li>D) Premium / Special Services</li>
              <li>E) Airport Pickup & Drop-off Rides</li>
            </ul>
          </div>

          {/* 4. GENERAL PRINCIPLES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              4. GENERAL PRINCIPLES (GLOBAL)
              <br />
              ────────────────────────────────────────────
            </h3>
            <h4 className="text-base font-semibold">
              4.1 Marketplace Fairness
            </h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Drivers are independent operators setting their own prices.
              </li>
              <li>
                Cancellations directly affect time, fuel, airport access fees,
                and earnings.
              </li>
            </ul>
            <h4 className="text-base font-semibold">
              4.2 Communication Obligation
            </h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Both parties must remain reachable via in-app call or chat.
              </li>
              <li>
                Failure to respond at airports is treated as high-severity
                misuse.
              </li>
            </ul>
            <h4 className="text-base font-semibold">4.3 Local Law Supremacy</h4>
            <p className="text-sm font-normal md:text-base">
              Where local regulations conflict, local law prevails.
            </p>
          </div>

          {/* 5. PASSENGER CANCELLATION RULES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              5. PASSENGER CANCELLATION RULES
              <br />
              ────────────────────────────────────────────
            </h3>

            <h4 className="text-base font-semibold">
              5.1 FREE CANCELLATION (STANDARD GRACE PERIOD)
            </h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Passenger may cancel FREE within <strong>2 minutes</strong> of
                driver assignment
              </li>
              <li>
                Applies only if driver has not started driving towards
                passenger&apos;s pickup location
              </li>
            </ul>

            <h4 className="text-base font-semibold">
              ────────────────────────────────────────────
              <br />
              5.2 ON-DEMAND RIDES – PASSENGER CANCELS
              <br />
              ────────────────────────────────────────────
            </h4>
            <p className="text-sm font-semibold md:text-base">
              (A) After Grace Period, Before Driver Arrival
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee: MAX (100% of estimated fare, Base Fee)</li>
              <li>Driver receives: 50%</li>
              <li>Platform retains: 50%</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              (B) After Driver Arrival (Before Wait Time Ends)
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Fee: MAX (100% of estimated fare, Higher Base Fee)</li>
              <li>Driver receives: 50%</li>
              <li>Platform retains: 50%</li>
            </ul>

            <h4 className="text-base font-semibold">
              ────────────────────────────────────────────
              <br />
              5.3 PASSENGER NO-SHOW (NON-AIRPORT)
              <br />
              ────────────────────────────────────────────
            </h4>
            <p className="text-sm font-semibold md:text-base">
              Standard Wait Times:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>On-Demand: 5 minutes</li>
              <li>Scheduled/Premium: 7 minutes</li>
              <li>Long-Distance: 10 minutes</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">No-Show Fee:</p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                MAX (100% of fare depending on ride type, No-Show Base Fee)
              </li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              Driver Compensation:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>50% depending on ride type</li>
            </ul>
          </div>

          {/* 6. AIRPORT PICKUP – SPECIAL RULES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              6. AIRPORT PICKUP – SPECIAL RULES
              <br />
              ────────────────────────────────────────────
            </h3>
            <p className="text-sm font-normal md:text-base">
              Airport pickups involve regulated zones, restricted waiting,
              parking fees, and flight-related uncertainties. These rules
              override standard pickup rules.
            </p>

            <h4 className="text-base font-semibold">
              6.1 AIRPORT GRACE & ARRIVAL CONDITIONS
            </h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Grace Period after driver assignment: <strong>2 minutes</strong>
              </li>
              <li>
                Driver arrival is recognized when:
                <ul className="ml-4 list-inside list-disc">
                  <li>Driver reaches designated airport pickup zone, AND</li>
                  <li>Marks &quot;Arrived&quot; or system confirms via GPS</li>
                </ul>
              </li>
            </ul>

            <h4 className="text-base font-semibold">
              6.2 FLIGHT DELAY & TRACKING RESPONSIBILITY
            </h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Passengers are responsible for:
                <ul className="ml-4 list-inside list-disc">
                  <li>Providing correct flight number (where requested)</li>
                  <li>
                    Monitoring flight delays and updating pickup time if needed
                  </li>
                </ul>
              </li>
              <li>
                Flight delays do NOT automatically waive cancellation or no-show
                fees unless the driver has not yet departed toward the airport.
              </li>
            </ul>

            <h4 className="text-base font-semibold">
              6.3 AIRPORT WAIT TIME (EXTENDED)
            </h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Standard airport wait time: <strong>30 minutes</strong>
              </li>
              <li>
                Premium / International arrivals: <strong>60 minutes</strong>
              </li>
              <li>After wait time expires, passenger is marked as No-Show.</li>
            </ul>

            <h4 className="text-base font-semibold">
              6.4 AIRPORT PASSENGER NO-SHOW
            </h4>
            <p className="text-sm font-normal md:text-base">Occurs when:</p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Driver arrived at correct terminal/pickup zone, AND</li>
              <li>Driver waited full airport wait time, AND</li>
              <li>Passenger failed to appear or respond</li>
            </ul>
            <p className="text-sm font-semibold md:text-base">
              Airport No-Show Fee:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>MAX (100% of estimated fare, Airport No-Show Base Fee)</li>
              <li>
                Plus airport parking, tolls, or access fees (where applicable)
              </li>
            </ul>
            <p className="text-sm font-semibold md:text-base">Compensation:</p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Driver receives: 30%</li>
              <li>GetTranzport retains: 70%</li>
            </ul>

            <h4 className="text-base font-semibold">
              6.5 AIRPORT PASSENGER CANCELLATION (LATE)
            </h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Cancel after driver is en-route to airport:
                <ul className="ml-4 list-inside list-disc">
                  <li>Fee: MAX (100% of fare, Airport Base Fee)</li>
                </ul>
              </li>
              <li>
                Cancel after driver arrival:
                <ul className="ml-4 list-inside list-disc">
                  <li>Treated as Airport No-Show</li>
                </ul>
              </li>
            </ul>

            <h4 className="text-base font-semibold">
              6.6 AIRPORT DRIVER CANCELLATION
            </h4>
            <p className="text-sm font-normal md:text-base">
              Drivers must avoid airport cancellations except for valid reasons.
            </p>
            <p className="text-sm font-semibold md:text-base">
              Driver Cancels:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Before en-route → No penalty or low penalty</li>
              <li>After en-route or arrival → 10–20% penalty</li>
              <li>Passenger receives priority rematch + credit</li>
            </ul>

            <h4 className="text-base font-semibold">
              6.7 MISSED CONNECTIONS & BORDER DELAYS
            </h4>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Immigration, customs, or baggage delays are passenger
                responsibility
              </li>
              <li>
                Extended waits beyond airport wait time are billable or no-show
                eligible
              </li>
            </ul>
          </div>

          {/* 7. SCHEDULED / RESERVED RIDES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              7. SCHEDULED / RESERVED RIDES
              <br />
              ────────────────────────────────────────────
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Cancel 60+ minutes before pickup → FREE</li>
              <li>Cancel 15–59 minutes → 25% fare (Driver 30%)</li>
              <li>Cancel &lt;15 minutes or en-route → 35% fare (Driver 30%)</li>
              <li>Scheduled No-Show → 100% fare (Driver 30%)</li>
            </ul>
          </div>

          {/* 8. LONG-DISTANCE / INTERCITY RIDES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              8. LONG-DISTANCE / INTERCITY RIDES
              <br />
              ────────────────────────────────────────────
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Cancel 24+ hours before → FREE</li>
              <li>Cancel 2–24 hours → 80% fare (Driver 30%)</li>
              <li>Cancel &lt;2 hours or en-route → 100% fare (Driver 30%)</li>
              <li>No-Show → 100% fare (Driver 30%)</li>
            </ul>
          </div>

          {/* 9. DRIVER CANCELLATION & PENALTIES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              9. DRIVER CANCELLATION & PENALTIES
              <br />
              ────────────────────────────────────────────
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Driver Grace Period: 2 minutes</li>
              <li>Late cancellation: 5–15% penalty</li>
              <li>
                Driver No-Show / Abandonment:
                <ul className="ml-4 list-inside list-disc">
                  <li>15–25% penalty</li>
                  <li>Reduced visibility or suspension</li>
                  <li>Passenger compensated</li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 10. VALID EXCEPTIONS */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              10. VALID EXCEPTIONS (WAIVERS)
              <br />
              ────────────────────────────────────────────
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Safety threats or illegal requests</li>
              <li>Medical emergencies</li>
              <li>Severe weather or road closures</li>
              <li>Verified system errors</li>
              <li>Documented vehicle breakdowns</li>
              <li>Accessibility accommodations</li>
            </ul>
          </div>

          {/* 11. REPEATED MISUSE & ESCALATION */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              11. REPEATED MISUSE & ESCALATION
              <br />
              ────────────────────────────────────────────
            </h3>
            <p className="text-sm font-semibold md:text-base">Passengers:</p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Repeated airport no-shows may lead to
                <ul className="ml-4 list-inside list-disc">
                  <li>Higher fees</li>
                  <li>Pre-authorization requirement</li>
                  <li>Account restriction</li>
                </ul>
              </li>
            </ul>
            <p className="text-sm font-semibold md:text-base">Drivers:</p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Repeated airport cancellations may lead to
                <ul className="ml-4 list-inside list-disc">
                  <li>Loss of airport trip eligibility</li>
                  <li>Suspension or deactivation</li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 12. REFUNDS, DISPUTES & PAYMENT */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              12. REFUNDS, DISPUTES & PAYMENT
              <br />
              ────────────────────────────────────────────
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Disputes within 48 hours</li>
              <li>
                Evidence: GPS, call logs, Pickup location landmark pictures,
                timestamps, etc.
              </li>
              <li>Fees charged in local currency</li>
              <li>Tips excluded</li>
            </ul>
          </div>

          {/* 13. POLICY ACCEPTANCE */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              ────────────────────────────────────────────
              <br />
              13. POLICY ACCEPTANCE
              <br />
              ────────────────────────────────────────────
            </h3>
            <p className="text-sm font-normal md:text-base">
              By using GetTranzport.com as a Passenger or Driver, you agree to
              this policy.
            </p>
            <p className="text-sm font-semibold md:text-base">
              Support: support@gettranzport.com
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
