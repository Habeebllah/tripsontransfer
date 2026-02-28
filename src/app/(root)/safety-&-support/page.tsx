import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Safety & Support",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl">
            🚗 Safety & Support — Your Peace of Mind Comes First.
          </h1>
          <p className="text-sm font-normal md:text-base">
            At GetTranzport, nothing matters more than your safety, comfort, and
            confidence when you ride with us. That’s why we’ve built our entire
            platform — technology, drivers, vehicles, and support — around the
            highest standards of safety and responsiveness.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🔐 Safety Is Our Priority</h3>
            <p className="text-sm font-normal md:text-base">
              We’re committed to ensuring every trip with GetTranzport is secure
              and stress-free. Here’s how we protect you:
            </p>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">
                  ✔ Verified Drivers & Vehicles
                </h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Every driver on our platform undergoes thorough screening
                    and vehicle verification before they’re approved to carry
                    passengers. You can always check driver name, photo, vehicle
                    model and license plate before boarding.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">
                  ✔ Real-Time Ride Tracking
                </h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Our app lets you track your journey in real time. Share your
                    trip with friends or family straight from the app so someone
                    you trust always knows where you are.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">
                  ✔ In-App Support & Emergency Tools
                </h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    If you ever feel unsafe — or have an urgent concern — our
                    in-app support and emergency features connect you instantly
                    to help.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">
                  ✔ Quality Standards & Ongoing Training
                </h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Drivers follow clear safety protocols and regular training
                    to ensure professional behaviour and safe driving habits on
                    every ride.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🛡️ Ride With Confidence</h3>
            <p className="text-sm font-normal md:text-base">
              Here are simple steps you can follow to make your journey even
              safer:
            </p>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">1. Confirm Your Ride</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Before getting in, check that the driver and vehicle details
                    in your app match the car that arrives.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">2. Stay Connected</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Share your trip details with a friend or family member —
                    it’s a quick way to stay safer.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">3. Ride Smart</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    Wait inside until your driver arrives, keep your belongings
                    with you, and sit in the back seat if it makes you more
                    comfortable.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-base font-bold">4. Trust Your Instincts</h4>
                <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
                  <li>
                    If something feels wrong, you can always cancel the ride or
                    contact support. Never hesitate to reach out for help.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              🆘 24/7 Support When You Need It
            </h3>
            <p className="text-sm font-normal md:text-base">
              Got questions? Need help during your ride? Our support team is
              available around the clock. Contact us anytime through:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>
                <strong>📞 Phone / In-App Chat:</strong> Available 24/7
              </li>
              <li>
                <strong>📩 Email Support:</strong>{" "}
                <Link
                  href="mailto:support@gettranzport.com"
                  className="text-blue-600 hover:underline"
                >
                  support@gettranzport.com
                </Link>
              </li>
              <li>
                <strong>🚨 Emergency Assistance:</strong> Use the in-app
                emergency button if you feel unsafe at any time.
              </li>
            </ul>
            <p className="text-sm font-normal md:text-base">
              We’re here to support you — before, during, and after your trip.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">📍 What About Drivers?</h3>
            <p className="text-sm font-normal md:text-base">
              Safety works both ways. We also provide:
            </p>
            <ul className="text-sm font-normal md:text-base list-disc list-inside ml-4">
              <li>
                <strong>Driver Safety Guidelines & Best Practices:</strong> To
                help our drivers focus on road safety, customer care, and
                professionalism.
              </li>
              <li>
                <strong>Ongoing Safety Resources & Education:</strong> To make
                sure all our partners are informed about industry best
                practices.
              </li>
              <li>
                <strong>Responsive Support Hub:</strong> If a driver has
                questions or concerns, GetTranzport support is always just a
                message away.
              </li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">📌 Final Note</h3>
            <p className="text-sm font-normal md:text-base">
              With GetTranzport, you’re choosing more than a ride — you’re
              choosing a trusted transportation partner that cares deeply about
              your well-being. We continually improve our safety tools,
              features, and support systems so every trip feels reliable,
              comfortable, and secure.
            </p>
            <p className="text-sm md:text-base font-bold">
              Let’s get you where you need to be — safely. 🚘
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
