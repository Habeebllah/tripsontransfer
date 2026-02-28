import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Download App",
};

export default function page() {
  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Download the &quot;GetTranzport&quot; App
          </h1>
          <p className="text-sm font-normal md:text-base">
            The Tranzport app by GetTranzport lets passengers book rides and
            drivers accept trips seamlessly—anywhere, anytime.
          </p>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              Available on All Major Platforms
            </h3>
            <p className="text-sm font-normal md:text-base">
              You can download and install the Tranzport app on your preferred
              device using the official app stores below.
            </p>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              📱 Android (Google Play Store)
            </h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">
                  How to Download & Install
                </h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>Open Google Play Store on your Android device</li>
                  <li>
                    Search for “GetTranzport - Ubiquitous Ride &quot; or &quot;GetTranzport - Ubiquitous Driver&quot;
                  </li>
                  <li>Tap Install</li>
                  <li>Open the app once installation is complete</li>
                  <li>Sign up or log in to start using Tranzport</li>
                </ul>
                <p className="mt-2 text-sm font-normal md:text-base">
                  👉{" "}
                  <Link href="#" className="text-blue-600 hover:underline">
                    Download on Google Play.
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              🍎 iPhone & iPad (Apple App Store)
            </h3>
            <div className="col-start gap-3">
              <div>
                <h4 className="text-base font-bold">
                  How to Download & Install
                </h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>Open the Apple App Store</li>
                  <li>
                    Search for “GetTranzport - Ubiquitous Ride &quot; or &quot;GetTranzport - Ubiquitous Driver&quot;
                  </li>
                  <li>Tap Get and authenticate if required</li>
                  <li>Open the app after installation</li>
                  <li>Create an account or sign in</li>
                </ul>
                <p className="mt-2 text-sm font-normal md:text-base">
                  👉{" "}
                  <Link href="#" className="text-blue-600 hover:underline">
                    Download on the App Store.
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🌐 Web App (All Devices)</h3>
            <p className="text-sm font-normal md:text-base">
              If you prefer not to install an app, Tranzport also works directly
              in your browser.
            </p>
            <div className="col-start mt-2 gap-3">
              <div>
                <h4 className="text-base font-bold">How to Access</h4>
                <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
                  <li>
                    Visit{" "}
                    <Link
                      href="https://gettranzport.com/"
                      className="text-blue-600 hover:underline"
                    >
                      https://gettranzport.com
                    </Link>
                  </li>
                  <li>Log in or create an account</li>
                  <li>Book rides or manage trips online</li>
                </ul>
                <p className="mt-2 text-sm font-normal md:text-base">
                  👉{" "}
                  <Link
                    href="https://gettranzport.com/"
                    className="text-blue-600 hover:underline"
                  >
                    Use GetTranzport on the Web.
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">
              👤 Choose Your Role in the App
            </h3>
            <p className="text-sm font-normal md:text-base">
              After installation, select how you want to use GetTranzport:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Passenger App – Book city-to-city, airport pick-up & drop-off,
                and long-distance rides
              </li>
              <li>Driver App – Accept trips, set prices, and earn more.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">🔒 App Safety & Compatibility</h3>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>Works on Android & iOS devices</li>
              <li>Optimized for phones and tablets</li>
              <li>Secure login and data protection</li>
              <li>Regular updates for performance and security.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">❓ Need Help Installing?</h3>
            <p className="text-sm font-normal md:text-base">
              If you experience any issues downloading or installing the app:
            </p>
            <ul className="ml-4 list-inside list-disc text-sm font-normal md:text-base">
              <li>
                Visit{" "}
                <Link href="/support" className="text-blue-600 hover:underline">
                  https://gettranzport.com/support
                </Link>
              </li>
              <li>Contact customer support directly from the app.</li>
            </ul>
          </div>

          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">Start Your Journey Today</h3>
            <p className="text-sm font-normal md:text-base">
              Download the &quot;GetTranzport&quot; app and enjoy fair,
              transparent, and flexible transportation fares—globally.
            </p>
            <p className="mt-2 text-sm font-normal md:text-base">
              👉{" "}
              <Link
                href="https://gettranzport.com/"
                className="text-blue-600 hover:underline"
              >
                GetTranzport.com
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
