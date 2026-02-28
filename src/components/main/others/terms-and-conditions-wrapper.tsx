export default function TermsAndConditionsWrapper() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            GetTranzport Terms & Conditions
          </h1>
          <div className="flex flex-col gap-1">
            <h5 className="text-base font-bold text-gray-600">
              Effective Date: 2026
            </h5>
            <h5 className="text-base font-bold">
              Last Updated: February 27, 2026
            </h5>
          </div>

          <p className="text-sm font-normal md:text-base">
            Welcome to GetTranzport. These Terms & Conditions (“Terms”) govern
            your access to and use of the GetTranzport website, services, and
            SMS communications. By accessing or using our services, you agree to
            be bound by these Terms.
          </p>

          <hr className="border-gray-200" />

          {/* 1 - 4: BASICS */}
          <div className="grid gap-6">
            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">1. About GetTranzport</h3>
              <p className="text-sm md:text-base">
                GetTranzport provides transportation booking, ride coordination,
                and related digital services through its website and
                applications.
              </p>
            </div>

            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">2. Eligibility</h3>
              <p className="text-sm md:text-base">
                You must be at least 18 years old to use our services or have
                explicit permission from a legal guardian.
              </p>
            </div>

            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">3. User Accounts</h3>
              <p className="text-sm md:text-base">
                You are responsible for maintaining the confidentiality of your
                login credentials and for all activity occurring under your
                account.
              </p>
            </div>

            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">4. Acceptable Use</h3>
              <ul className="ml-4 list-inside list-disc text-sm md:text-base">
                <li>
                  No unlawful purposes or interference with system security.
                </li>
                <li>
                  No unauthorized access to other accounts or internal systems.
                </li>
                <li>No harassment or abuse of other marketplace users.</li>
              </ul>
            </div>
          </div>

          {/* 5 - 10: LEGALITIES */}
          <div className="grid gap-6">
            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">5. Payments & Services</h3>
              <p className="text-sm md:text-base">
                All pricing and fees are displayed at the time of booking. We
                reserve the right to modify pricing at any time.
              </p>
            </div>

            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">6. Intellectual Property</h3>
              <p className="text-sm md:text-base">
                All branding, logos, and software are the exclusive property of
                GetTranzport.
              </p>
            </div>

            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">7. Limitation of Liability</h3>
              <p className="text-sm font-medium italic md:text-base">
                To the fullest extent permitted by law, GetTranzport shall not
                be liable for indirect, incidental, or consequential damages
                arising from use of the service.
              </p>
            </div>
          </div>

          {/* 11. SMS PROGRAM (Twilio Compliance) */}
          <div className="col-start gap-4 rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-lg font-bold underline">
              11. GetTranzport SMS Program Terms
            </h3>

            <div className="grid gap-3 text-sm md:text-base">
              <p>
                <strong>Program Name:</strong> GetTranzport Account Verification
                Alerts
              </p>
              <p>
                <strong>Description:</strong> We send transactional SMS
                containing one-time passcodes (OTP) and security alerts. These
                are strictly service-related.
              </p>
              <p>
                <strong>Consent:</strong> By providing your mobile number and
                requesting a code, you consent to receive SMS for authentication
                purposes.
              </p>
              <p>
                <strong>Frequency:</strong> Varies based on user actions
                (logins, password resets).
              </p>
              <p>
                <strong>Opt-Out:</strong> Reply <strong>STOP</strong> to
                unsubscribe at any time. Reply <strong>HELP</strong> for
                assistance.
              </p>
              <p>
                <strong>Carrier Disclaimer:</strong> Mobile carriers are not
                liable for delayed or undelivered messages.
              </p>
              <p className="text-xs italic">
                Consent to receive SMS is not a condition of purchasing any
                services.
              </p>
            </div>
          </div>

          {/* 12 - 14: MISC */}
          <div className="grid gap-6">
            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">12. Third-Party Services</h3>
              <p className="text-sm md:text-base">
                We integrate with third-party providers but are not responsible
                for their independent policies or performance.
              </p>
            </div>

            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">13. Changes to Terms</h3>
              <p className="text-sm md:text-base">
                Continued use of the service after updates constitutes
                acceptance of the revised Terms.
              </p>
            </div>

            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">14. Governing Law</h3>
              <p className="text-sm md:text-base">
                These Terms are governed by the laws of the applicable
                jurisdiction where GetTranzport operates (Winnipeg MB, Canada).
              </p>
            </div>
          </div>

          {/* 15. CONTACT */}
          <div className="col-start gap-2 rounded-md bg-blue-50 p-4">
            <h3 className="text-lg font-bold text-blue-900">
              15. Contact Information
            </h3>
            <p className="text-sm md:text-base">
              Email:{" "}
              <a
                href="mailto:support@gettranzport.com"
                className="font-bold underline"
              >
                support@gettranzport.com
              </a>
              <br />
              Website:{" "}
              <a
                href="https://gettranzport.com"
                className="font-bold underline"
              >
                https://gettranzport.com
              </a>
            </p>
          </div>

          <p className="mt-8 text-center text-sm font-bold opacity-75">
            GetTranzport – Fair, Transparent, Worldwide Transportation
            Marketplace.
          </p>
        </div>
      </section>
    </main>
  );
}
