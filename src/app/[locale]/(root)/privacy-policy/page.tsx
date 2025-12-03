import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Privacy Policy",
};

export default function page() {
  return (
    <main>
      <section className="w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-Grey-900 text-3xl font-bold md:text-4xl lg:text-5xl">
            GetTranzport.com – Driver Data Privacy Agreement.
          </h1>
          <h5 className="text-base font-bold">Last Updated: December 2025</h5>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">1. Introduction</h3>
            <p className="text-sm font-normal md:text-base">
              This agreement explains how GetTranzport.com collects, stores, processes, and protects personal and professional data belonging to registered drivers.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">2. Purpose of Data Collection</h3>
            <p className="text-sm font-normal md:text-base">
              Driver data is collected to:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Verify driver identity</li>
              <li>Ensure safety and trust</li>
              <li>Match drivers with passenger ride requests</li>
              <li>Maintain compliance with global regulations</li>
              <li>Prevent fraud or misuse</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">3. Data We Collect from Drivers</h3>
            <p className="text-sm font-normal md:text-base">
              A. Personal Identification
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Full name</li>
              <li>Date of birth</li>
              <li>Phone number</li>
              <li>Email address</li>
              <li>Government-issued ID</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              B. Professional Information
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Driver&apos;s license details</li>
              <li>Vehicle registration documents</li>
              <li>Insurance records</li>
              <li>Background check verification</li>
              <li>Driving experience</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              C. Platform Usage Data
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Trip history</li>
              <li>Earnings data</li>
              <li>Ratings and reviews</li>
              <li>Cancellation patterns</li>
              <li>Support communication logs</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              D. Technical Data
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Device information</li>
              <li>IP address</li>
              <li>Geolocation (for ride accuracy)</li>
              <li>App activity and analytics</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">4. How Driver Data Is Used</h3>
            <p className="text-sm font-normal md:text-base">
              We use data to:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Verify identity and vehicle eligibility</li>
              <li>Connect drivers with passenger bookings</li>
              <li>Process earnings and payments</li>
              <li>Resolve disputes</li>
              <li>Ensure policy compliance</li>
              <li>Improve platform safety</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">5. Data Sharing</h3>
            <p className="text-sm font-normal md:text-base">
              We share driver data ONLY with:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Passengers (limited information)</li>
              <li>Payment processors</li>
              <li>Customer support teams</li>
              <li>Legal authorities (when required)</li>
              <li>Verified operational partners</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              We do not sell driver data.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">6. Information Visible to Passengers</h3>
            <p className="text-sm font-normal md:text-base">
              Passengers may see:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Driver name</li>
              <li>Vehicle type and license plate</li>
              <li>Driver rating</li>
              <li>Profile photo (optional)</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Passengers will NOT see:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>ID numbers</li>
              <li>Insurance documents</li>
              <li>Personal background data</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">7. Data Security Measures</h3>
            <p className="text-sm font-normal md:text-base">
              We use:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Data encryption</li>
              <li>Secure cloud hosting</li>
              <li>Multi-layer access controls</li>
              <li>Continuous security monitoring</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">8. Data Retention</h3>
            <p className="text-sm font-normal md:text-base">
              Driver data is retained for:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Account lifetime</li>
              <li>Fraud prevention</li>
              <li>Legal compliance periods</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Deletion requests may be honored where permitted by law.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">9. Driver Rights</h3>
            <p className="text-sm font-normal md:text-base">
              Drivers may request:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Data access</li>
              <li>Data correction</li>
              <li>Data deletion</li>
              <li>Data portability</li>
              <li>Consent withdrawal</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Email requests to: privacy@GetTranzport.com
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">10. International Data Transfers</h3>
            <p className="text-sm font-normal md:text-base">
              We comply with:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>GDPR</li>
              <li>CCPA</li>
              <li>NDPR</li>
              <li>PIPEDA</li>
              <li>International privacy frameworks</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">11. Confidentiality Obligations</h3>
            <p className="text-sm font-normal md:text-base">
              Drivers agree to:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Keep passenger data confidential</li>
              <li>Use information solely for trip-related purposes</li>
              <li>Avoid sharing or storing passenger data outside the platform</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">12. Policy Updates</h3>
            <p className="text-sm font-normal md:text-base">
              We may update this document periodically.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">13. Contact Information</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Email: privacy@GetTranzport.com</li>
              <li>Website: www.GetTranzport.com</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
