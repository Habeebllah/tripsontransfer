import type { Metadata } from "next";
import Script from "next/script";
import "../globals.css";
import { cn } from "@/lib/utils";
import { inter } from "../../../public/fonts";
import { Toaster } from "sonner";
import { ApplicationProvider } from "@/context/application-context";
import NextTopLoader from "nextjs-toploader";
import initTranslations from "../i18n";
import TranslationsProvider from "@/context/translations-provider";
import MapProvider from "@/context/map-provider";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "@/context/authenticaion-context";
import { getUserApi } from "@/services/apis/auth.api";
import SiteUnderConstructionInfo from "@/components/ui/widgets/site-under-construction-info";

export const metadata: Metadata = {
  title: {
    template: "%s | GetTranzport",
    default: "GetTranzport - Travel Made Simple & Reliable",
  },
  description:
    "GetTranzport.com is a world-wide long-distance ride-hiring and intercity mobility platform created to transform the global transportation landscape. Registered on August 20, 2024, GetTranzport.com was founded by Mr. Adewale Raheem with a clear mission to end the era of transportation companies dictating unfair fare prices to passengers. The platform introduces a revolutionary model where professional drivers set their own fare prices, and passengers instantly receive multiple quotes to choose from. This transparent pricing method is known as a 'private-sector-driven marketplace', where GetTranzport.com acts purely as an intermediary, ensuring fairness and balance without interfering in fare decisions. ",
};

const i18nNamespaces = ["website"];

interface LayoutProps {
  params: Promise<{
    locale: string;
  }>;
  children: React.ReactNode;
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, i18nNamespaces);
  const user = await getUserApi();

  return (
    <html>
      <body className={cn("font-inter antialiased", inter.variable)}>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MZZ3SZSR');`}
        </Script>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MZZ3SZSR"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17776055891"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17776055891');
          `}
        </Script>
        <TranslationsProvider
          resources={resources}
          locale={locale}
          namespaces={i18nNamespaces}
        >
          <GoogleOAuthProvider
            clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID as string}
          >
            <ApplicationProvider>
              <AuthProvider
                initialUser={user.ok ? user.body.data : null}
                authenticated={user.ok}
              >
                <MapProvider>
                  <SiteUnderConstructionInfo />
                  <NextTopLoader showSpinner={false} />
                  {children}
                  <Toaster position="top-right" />
                </MapProvider>
              </AuthProvider>
            </ApplicationProvider>
          </GoogleOAuthProvider>
        </TranslationsProvider>
      </body>
    </html>
  );
}
