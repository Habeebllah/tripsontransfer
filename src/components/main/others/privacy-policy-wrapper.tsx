export default function PrivacyPolicyWrapper() {
  return (
    <main>
      <section className="w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-Grey-900 text-3xl font-bold md:text-4xl lg:text-5xl">
            GetTranzport Privacy Policy
          </h1>
          <div className="flex flex-col gap-1">
            <h5 className="text-base font-bold">
              Effective Date: February 27, 2026
            </h5>
            <p className="text-sm text-blue-600 underline">
              https://gettranzport.com/privacy-policy
            </p>
          </div>

          <p className="text-sm md:text-base">
            GetTranzport Inc. (“GetTranzport,” “we,” “our,” or “us”) operates a
            long-distance ride-hire passenger transportation platform connecting
            riders with independent drivers for intercity and regional travel.
          </p>

          <p className="text-sm md:text-base">
            This Privacy Policy explains how we collect, use, disclose, and
            protect your information when you use our website, mobile
            applications, and related services (collectively, the “Platform”).
            By using GetTranzport, you agree to the practices described in this
            Policy.
          </p>

          <hr className="border-gray-200" />

          {/* 1. SCOPE */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">1. Scope</h3>
            <p className="text-sm md:text-base">
              This Policy applies to all users of GetTranzport, including:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              <li>Riders (passengers)</li>
              <li>Drivers</li>
              <li>Website visitors</li>
            </ul>
            <p className="text-sm md:text-base">
              It applies to personal information that identifies you directly or
              indirectly. Your use of the Platform is also governed by our Terms
              of Service.
            </p>
          </div>

          {/* 2. INFORMATION WE COLLECT */}
          <div className="col-start gap-4">
            <h3 className="text-lg font-bold">2. Information We Collect</h3>

            <div className="col-start gap-2">
              <p className="text-sm font-semibold md:text-base">
                a. Information You Provide
              </p>
              <ul className="ml-4 list-inside list-disc text-sm md:text-base">
                <li>Name, Email address, Phone number</li>
                <li>Profile photo, Date of birth</li>
                <li>Payment details</li>
              </ul>
              <p className="text-sm italic md:text-base">Driver Applicants:</p>
              <ul className="ml-4 list-inside list-disc text-sm md:text-base">
                <li>Address, Driver’s licence</li>
                <li>Vehicle and insurance details</li>
                <li>Background check and Tax information</li>
              </ul>
            </div>

            <div className="col-start gap-2">
              <p className="text-sm font-semibold md:text-base">
                b. Information Collected Automatically
              </p>
              <ul className="ml-4 list-inside list-disc text-sm md:text-base">
                <li>
                  <strong>Location Data:</strong> Real-time and approximate data
                  for matching and safety.
                </li>
                <li>
                  <strong>Trip Information:</strong> Pickup/destination,
                  duration, distance, and fares.
                </li>
                <li>
                  <strong>Device Data:</strong> IP address, browser type, and
                  OS.
                </li>
                <li>
                  <strong>Cookies:</strong> Used for functionality and usage
                  analytics.
                </li>
              </ul>
            </div>

            <div className="col-start gap-2">
              <p className="text-sm font-semibold md:text-base">
                c. Information From Third Parties
              </p>
              <p className="text-sm md:text-base">
                We may receive information from identity providers, payment
                processors, and marketing partners.
              </p>
            </div>
          </div>

          {/* 3. HOW WE USE YOUR INFORMATION */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              3. How We Use Your Information
            </h3>
            <ul className="ml-4 list-inside list-disc text-sm md:text-base">
              <li>Provide ride-matching and trip services</li>
              <li>Process payments and verify identities</li>
              <li>Maintain platform safety and prevent fraud</li>
              <li>Provide customer support and improve features</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          {/* 4. HOW WE SHARE INFORMATION */}
          <div className="col-start gap-4">
            <h3 className="text-lg font-bold">4. How We Share Information</h3>
            <div className="col-start gap-2">
              <p className="text-sm font-semibold md:text-base">
                Between Riders and Drivers
              </p>
              <p className="text-sm md:text-base">
                Drivers see Rider name, pickup/destination, photo, and rating.
                Riders see Driver name/photo, vehicle details, license plate,
                and real-time location.
              </p>
            </div>
            <div className="col-start gap-2">
              <p className="text-sm font-semibold md:text-base">
                Service Providers & Legal
              </p>
              <p className="text-sm md:text-base">
                We share data with trusted vendors (hosting, payment, etc.) or
                to comply with legal requirements.
              </p>
            </div>
          </div>

          {/* 5. DATA RETENTION */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">5. Data Retention</h3>
            <p className="text-sm md:text-base">
              We retain data as long as your account is active and for legal/tax
              purposes (typically up to 7 years for transaction records).
            </p>
          </div>

          {/* 12. SMS & A2P DISCLOSURE */}
          <div className="col-start gap-2 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h3 className="text-lg font-bold">
              12. SMS & A2P Messaging Disclosure
            </h3>
            <p className="text-sm md:text-base">
              By providing your phone number, you agree to receive SMS/MMS
              messages related to trip updates, security notifications, and
              promotions.
            </p>
            <p className="mt-2 text-sm">
              <strong>Opt-out:</strong> Reply <strong>STOP</strong> to
              unsubscribe or <strong>HELP</strong> for assistance.
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Message and data rates may apply. Consent is not a condition of
              purchase.
            </p>
          </div>

          {/* 13. CONTACT */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">13. Contact Us</h3>
            <p className="text-sm md:text-base">
              📧 support@gettranzport.com
              <br />
              🌐 https://gettranzport.com
            </p>
          </div>

          <p className="mt-8 text-xs text-gray-500">
            ©️ 2026 GetTranzport Inc. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
