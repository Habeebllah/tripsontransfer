import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Service Agreement",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            GetTranzport.com – Global Service Agreement.
          </h1>
          <h5 className="text-base font-bold">Last Updated: December 2025</h5>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">1. Introduction</h3>
            <p className="text-sm font-normal md:text-base">
              This Service Agreement (“Agreement”) governs the use of the GetTranzport.com platform (“we”, “our”, “the Platform”). By accessing or using GetTranzport.com, passengers and drivers (“users”) agree to the terms outlined herein. GetTranzport.com operates as a worldwide digital marketplace connecting passengers with professional drivers for long-distance ride hiring.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">2. Scope of Agreement</h3>
            <p className="text-sm font-normal md:text-base">
              This Agreement applies to:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Passengers booking long-distance or intercity travel.</li>
              <li>Drivers providing transportation services.</li>
              <li>All countries, regions, and cities where GetTranzport.com is used.</li>
              <li>All versions of the GetTranzport.com platform, including web, mobile app, and API services.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">3. Nature of the Platform</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport.com is an intermediary marketplace. We:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Allow drivers to set their own fares.</li>
              <li>Allow passengers to choose their preferred fare.</li>
              <li>Are not a transportation company.</li>
              <li>Do not employ drivers.</li>
              <li>Do not own vehicles.</li>
              <li>Do not dictate pricing or operational schedules.</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              All transportation is provided independently by professional drivers.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">4. User Accounts and Eligibility</h3>
            <p className="text-sm font-normal md:text-base">
              Users must:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Be at least 18 years old.</li>
              <li>Provide accurate registration information.</li>
              <li>Maintain a valid email and phone number.</li>
              <li>Agree to verification processes.</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Drivers must additionally:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Hold a valid driver&apos;s license.</li>
              <li>Provide required vehicle documents.</li>
              <li>Meet insurance and regulatory requirements.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">5. Passenger Responsibilities</h3>
            <p className="text-sm font-normal md:text-base">
              Passengers agree to:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Provide accurate pickup and destination information.</li>
              <li>Be present at pickup location on time.</li>
              <li>Pay approved fares, wait-time fees, and stopover charges when applicable.</li>
              <li>Conduct themselves respectfully and lawfully.</li>
              <li>Avoid canceling rides without valid reasons.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">6. Driver Responsibilities</h3>
            <p className="text-sm font-normal md:text-base">
              Drivers agree to:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Provide safe, professional, legal transportation.</li>
              <li>Operate only roadworthy, insured vehicles.</li>
              <li>Honor agreed fares and avoid unfair pricing.</li>
              <li>Arrive on time and minimize cancellations.</li>
              <li>Maintain good communication with passengers.</li>
              <li>Follow platform rules and compliance requirements.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">7. Booking and Fare Structure</h3>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Drivers set their own fare prices.</li>
              <li>Passengers choose from available driver fares.</li>
              <li>The Platform does not interfere with prices.</li>
              <li>Any additional charges (extra stops, wait time) must be shown to and approved by passengers.</li>
              <li>All payments must be made through the Platform where applicable.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">8. Payment Terms</h3>
            <p className="text-sm font-normal md:text-base">
              Payments may be processed by:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Credit or debit cards.</li>
              <li>Mobile money systems.</li>
              <li>Local currency cash (where legally permitted).</li>
              <li>Third-party payment processors.</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Users agree that:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Fees are charged in local currency.</li>
              <li>Refunds are processed according to the Cancellation Policy.</li>
              <li>The Platform may deduct service fees from drivers.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">9. Cancellation and Refunds</h3>
            <p className="text-sm font-normal md:text-base">
              Cancellations are governed by the GetTranzport.com Cancellation Policy. Users agree that:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Passenger cancellations may incur fees.</li>
              <li>Driver cancellations may affect driver ratings and may result in penalties.</li>
              <li>No-show situations may incur additional fees.</li>
              <li>Refunds follow established procedures and timelines.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">10. Prohibited Activities</h3>
            <p className="text-sm font-normal md:text-base">
              Users must not:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Engage in fraud or identity misuse.</li>
              <li>Use the Platform for illegal activities.</li>
              <li>Harass, threaten, or abuse others.</li>
              <li>Manipulate fares or ratings.</li>
              <li>Circumvent Platform processes or payment systems.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">11. Ratings and Feedback</h3>
            <p className="text-sm font-normal md:text-base">
              Passengers and drivers may leave ratings or reviews. These must:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Be honest, respectful, and factual.</li>
              <li>Not contain abusive or discriminatory language.</li>
              <li>Not be used to manipulate or threaten other users.</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              GetTranzport.com may remove inappropriate ratings.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">12. Data Privacy and Protection</h3>
            <p className="text-sm font-normal md:text-base">
              Data processing is governed by:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>The Global Privacy Policy.</li>
              <li>The Driver Data Privacy Agreement.</li>
              <li>Applicable global privacy regulations including GDPR, CCPA, NDPR, and PIPEDA.</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Users agree that:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Personal data may be processed for identity verification, booking, safety, payment, and support.</li>
              <li>Data may be transferred internationally with appropriate safeguards.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">13. Platform Safety</h3>
            <p className="text-sm font-normal md:text-base">
              For global safety compliance:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Unsafe behavior may result in account suspension.</li>
              <li>Users must report accidents, violations, or safety concerns.</li>
              <li>Drivers must comply with all regional road safety rules.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">14. Service Limitations</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport.com:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Does not guarantee driver availability.</li>
              <li>Is not responsible for delays, traffic, weather, or road conditions.</li>
              <li>Does not guarantee uninterrupted platform access.</li>
              <li>May conduct maintenance without notice.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">15. Dispute Resolution</h3>
            <p className="text-sm font-normal md:text-base">
              Disputes may be submitted through:
            </p>
            <p className="text-sm font-normal md:text-base">
              Email: support@GetTranzport.com
            </p>
            <p className="text-sm font-normal md:text-base">
              GetTranzport.com will:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Review disputes fairly.</li>
              <li>Request supporting evidence.</li>
              <li>Respond within 1 to 5 business days depending on region.</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Severe disputes may be escalated to legal authorities if required.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">16. Suspension or Termination of Accounts</h3>
            <p className="text-sm font-normal md:text-base">
              The Platform may suspend or terminate accounts for:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Policy violations.</li>
              <li>Fraudulent behavior.</li>
              <li>Unsafe conduct.</li>
              <li>Excessive cancellations.</li>
              <li>Abuse of the system.</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              Drivers and passengers may request account reviews.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">17. Limitation of Liability</h3>
            <p className="text-sm font-normal md:text-base">
              To the fullest extent permitted by law:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>GetTranzport.com is not liable for driver actions, vehicle conditions, or trip outcomes.</li>
              <li>We are not responsible for accidents, damages, injuries, or losses occurring during trips.</li>
              <li>Our role is limited to marketplace facilitation.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">18. Amendments to this Agreement</h3>
            <p className="text-sm font-normal md:text-base">
              GetTranzport.com may update this policy periodically. Continued use of the Platform indicates acceptance of updated terms.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">19. Governing Law</h3>
            <p className="text-sm font-normal md:text-base">
              This Agreement is governed by:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>The jurisdiction where the user resides.</li>
              <li>Applicable international commercial and consumer protection laws.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">20. Contact Information</h3>
            <p className="text-sm font-normal md:text-base">
              For support or inquiries:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>Email: support@GetTranzport.com</li>
              <li>Website: www.GetTranzport.com</li>
              <li>Global Headquarters: Winnipeg MB, Canada</li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              GetTranzport.com – Connecting the World Through Fair, Transparent, Long-Distance Travel platform.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
