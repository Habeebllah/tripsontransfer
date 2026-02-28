export default function ServiceAgreementWrapper() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            GetTranzport.com – Global Service Agreement
          </h1>
          <div className="flex flex-col gap-1">
            <h5 className="text-base font-bold text-gray-600">
              Effective Date: December 2025
            </h5>
            <h5 className="text-base font-bold">
              Last Updated: February 27, 2026
            </h5>
          </div>

          <p className="text-sm font-normal md:text-base">
            Welcome to GetTranzport. This Global Service Agreement (“Agreement”)
            governs your access to and use of the GetTranzport platform,
            including our website, mobile applications, messaging services, and
            related services (collectively, the “Services”).
          </p>

          <p className="text-sm font-normal italic md:text-base">
            By creating an account, booking a ride, registering as a driver, or
            using any part of the Services, you agree to be bound by this
            Agreement.
          </p>

          <hr className="border-gray-200" />

          {/* 1. ABOUT */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">1. About GetTranzport</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport is a long-distance ride-hire and passenger
              transportation platform connecting riders with independent drivers
              for intercity and regional travel.
            </p>
          </div>

          {/* 2. ELIGIBILITY */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">2. Eligibility</h3>
            <p className="text-sm font-normal md:text-base">
              You must be at least 18 years old and capable of entering legally
              binding agreements to use our Services. You agree to provide
              accurate and complete information.
            </p>
          </div>

          {/* 3. ACCOUNT REGISTRATION */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">3. Account Registration</h3>
            <p className="text-sm font-normal md:text-base">
              You agree to provide accurate registration details, maintain the
              confidentiality of your login credentials, and notify us
              immediately of unauthorized use. You are responsible for all
              activities under your account.
            </p>
          </div>

          {/* 4. SERVICES */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">4. Services</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport provides a technology platform for ride booking,
              passenger transportation coordination, payments, and
              communications.{" "}
              <strong>GetTranzport is not a transportation carrier.</strong>{" "}
              Drivers are independent providers.
            </p>
          </div>

          {/* 5. PRICING & PAYMENTS */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">5. Pricing & Payments</h3>
            <p className="text-sm font-normal md:text-base">
              Fares are shown before confirmation and may include distance,
              time, and applicable surcharges. Payments are processed securely
              via third-party providers.
            </p>
          </div>

          {/* 6. USER CONDUCT */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">6. User Conduct</h3>
            <p className="text-sm font-normal md:text-base">
              You agree not to engage in unsafe or unlawful conduct, harass
              drivers or users, or misuse the platform. Violations may result in
              suspension or termination.
            </p>
          </div>

          {/* 7. INDEPENDENT DRIVERS */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">7. Independent Drivers</h3>
            <p className="text-sm font-normal md:text-base">
              Drivers are independent contractors and not employees or agents of
              GetTranzport.
            </p>
          </div>

          {/* 8. SMS & COMMUNICATIONS (Twilio Compliance) */}
          <div className="col-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-5">
            <h3 className="text-lg font-bold">
              8. SMS & Communications Consent (Twilio A2P Compliance)
            </h3>
            <p className="text-sm font-normal md:text-base">
              By providing your phone number and opting in, you consent to
              receive transactional and service-related SMS messages from
              GetTranzport, including ride confirmations, updates, and support
              notifications.
            </p>
            <div className="grid gap-2 text-sm md:text-base">
              <p>
                <strong>Opt-In Methods:</strong> Creating an account and
                checking the consent box, entering your phone number on our
                website/app, or texting START.
              </p>
              <p>
                <strong>Message Frequency:</strong> Frequency varies based on
                your bookings and activity.
              </p>
              <p>
                <strong>Rates:</strong> Message and data rates may apply.
              </p>
              <p>
                <strong>Opt-Out:</strong> Reply <strong>STOP</strong> to
                unsubscribe. Reply <strong>HELP</strong> for assistance.
              </p>
            </div>
            <p className="text-xs text-gray-500">
              We do not sell or share phone numbers for third-party marketing.
            </p>
          </div>

          {/* 9 - 11. PRIVACY, CANCELLATIONS, AVAILABILITY */}
          <div className="col-start gap-4">
            <div>
              <h3 className="text-lg font-bold">9. Privacy</h3>
              <p className="text-sm md:text-base">
                Your use of the Services is also governed by our Privacy Policy
                at{" "}
                <a
                  href="https://gettranzport.com/privacy-policy"
                  className="text-blue-600 underline"
                >
                  https://gettranzport.com/privacy-policy
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">10. Cancellations & Refunds</h3>
              <p className="text-sm md:text-base">
                Cancellation terms and applicable fees are shown at booking.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">11. Service Availability</h3>
              <p className="text-sm md:text-base">
                We do not guarantee uninterrupted service and may modify or
                discontinue Services at any time.
              </p>
            </div>
          </div>

          {/* 12. LIMITATION OF LIABILITY */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">12. Limitation of Liability</h3>
            <p className="text-sm font-normal md:text-base">
              To the maximum extent permitted by law, GetTranzport is not liable
              for indirect or consequential damages. Total liability shall not
              exceed the amount paid for the relevant service.
            </p>
          </div>

          {/* 13 - 16. INDEMNITY, TERMINATION, LAW, CHANGES */}
          <div className="col-start gap-4 text-sm md:text-base">
            <div>
              <h3 className="text-lg font-bold">13. Indemnification</h3>
              <p>
                You agree to indemnify GetTranzport from claims arising from
                your use of the Services or violation of this Agreement.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">14. Termination</h3>
              <p>
                We may suspend or terminate your account if you violate this
                Agreement or misuse the platform.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">15. Governing Law</h3>
              <p>
                This Agreement is governed by applicable laws in jurisdictions
                where GetTranzport operates.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">
                16. Changes to This Agreement
              </h3>
              <p>
                We may update this Agreement periodically. Continued use
                constitutes acceptance of updates.
              </p>
            </div>
          </div>

          {/* 17. CONTACT */}
          <div className="col-start mt-4 gap-2">
            <h3 className="text-lg font-bold">17. Contact Us</h3>
            <p className="text-sm font-normal md:text-base">
              <strong>GetTranzport Support</strong>
              <br />
              Website:{" "}
              <a href="https://gettranzport.com" className="text-blue-600">
                https://gettranzport.com
              </a>
              <br />
              Email:{" "}
              <a
                href="mailto:support@gettranzport.com"
                className="text-blue-600"
              >
                support@gettranzport.com
              </a>
            </p>
          </div>

          <p className="mt-10 text-center text-sm font-bold">
            GetTranzport.com – Connecting the World Through Fair, Transparent,
            Long-Distance Travel.
          </p>
        </div>
      </section>
    </main>
  );
}
