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
            DRIVER CANCELLATION POLICY
          </h1>
          <p className="text-lg font-normal">
            Effective Date: December 15, 2025. <br />
            <br />
            This Driver Cancellation Policy governs the obligations and
            penalties applicable to verified drivers (“Driver”, “Provider”) on
            the GetTranzport.com platform.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">1. GENERAL PRINCIPLES</h3>
            <p className="text-sm font-normal md:text-base">
              Drivers who accept a ride request agree to honour bookings, arrive
              on time, communicate proactively, and avoid unnecessary
              cancellations.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">2. DEFINITIONS</h3>
            <p className="text-sm font-normal md:text-base">
              Driver Cancellation – When a driver cancels a confirmed trip after
              acceptance.
              <br />
              Late Cancellation – Cancellation within 6 hours of pickup.
              <br />
              Critical Cancellation – Cancellation within 2 hours of pickup or
              after dispatch.
              <br />
              No-Show – Failure to arrive at pickup within 15 minutes or not
              communicating.
              <br />
              Driver Dispatch – When the driver begins traveling toward the
              pickup.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              3. PERMITTED CANCELLATIONS (NO PENALTY)
            </h3>
            <p className="text-sm font-normal md:text-base">
              - Wrong passenger address or refusal to update.
              <br />
              - Unsafe, illegal, or abusive passenger behavior.
              <br />
              - Excess luggage or seating issues.
              <br />
              - Extreme weather, road closures, emergencies.
              <br />
              - Vehicle breakdown (with proof).
              <br />- Health emergencies (with documentation).
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              4. NON-PERMITTED CANCELLATIONS (DRIVER AT FAULT)
            </h3>
            <p className="text-sm font-normal md:text-base">
              - Cancelling for higher-paying rides.
              <br />
              - Avoiding long-distance/rural trips.
              <br />
              - Personal schedule issues.
              <br />
              - Fuel cost concerns.
              <br />
              - Cancelling without communication.
              <br />- Repeated weekend/peak-hour cancellations.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              5. CANCELLATION WINDOWS & PENALTIES
            </h3>
            <p className="text-sm font-normal md:text-base">
              More than 24 hours: No fee, but recorded.
              <br />
              24–6 hours: $10–$20 deduction.
              <br />
              Less than 6 hours: $25–$50 deduction + rating impact.
              <br />
              After dispatch: $50–$75 deduction + possible suspension.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">6. DRIVER NO-SHOW POLICY</h3>
            <p className="text-sm font-normal md:text-base">
              A no-show occurs when the driver:
              <br />
              - Does not reach pickup,
              <br />
              - Is more than 15 minutes late,
              <br />- Ignores messages/calls.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Penalties:</h3>
            <p className="text-sm font-normal md:text-base">
              - $50–$100 deduction,
              <br />
              - 3–7 day suspension,
              <br />
              - Mandatory reliability training,
              <br />- Termination for repeated offenses.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">7. PASSENGER COMPENSATION</h3>
            <p className="text-sm font-normal md:text-base">
              If cancellation is driver’s fault, GetTranzport may provide:
              <br />
              - Free rebooking,
              <br />
              - Discount coupon,
              <br />
              - Full refund to passenger.
              <br />
              Driver may bear some compensation costs.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              8. UNACCEPTABLE DRIVER CONDUCT
            </h3>
            <p className="text-sm font-normal md:text-base">
              Includes:
              <br />
              - Asking for off-platform payments,
              <br />
              - Price renegotiation,
              <br />
              - Unsafe driving,
              <br />
              - Discrimination,
              <br />
              - Intoxication,
              <br />- Refusing lawful service animals.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              9. MULTIPLE CANCELLATION PATTERNS
            </h3>
            <p className="text-sm font-normal md:text-base">
              - Warning after 3 cancellations/30 days,
              <br />
              - Suspension after 5/30 days,
              <br />
              - Termination after 8/60 days.
              <br />
              Critical cancellations count double.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">10. BREAKDOWN OR EMERGENCY</h3>
            <p className="text-sm font-normal md:text-base">
              Driver must inform passenger + GetTranzport immediately. Failure =
              driver-fault cancellation.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              11. REFUND & PAYMENT ADJUSTMENTS
            </h3>
            <p className="text-sm font-normal md:text-base">
              Passengers receive full refund when cancellations are driver’s
              fault. Driver forfeits earnings and may pay penalties.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">12. FORCE MAJEURE</h3>
            <p className="text-sm font-normal md:text-base">
              No penalty for natural disasters, riots, or emergencies (with
              proof).
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">13. DISPUTE RESOLUTION</h3>
            <p className="text-sm font-normal md:text-base">
              Drivers may dispute penalties within 48 hours at:
              drivers@GetTranzport.com
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">14. POLICY UPDATES</h3>
            <p className="text-sm font-normal md:text-base">
              Policy may be updated anytime; continued use implies acceptance.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
