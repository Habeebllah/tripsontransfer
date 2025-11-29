import type { Metadata } from "next";
import "../globals.css";
import { cn } from "@/lib/utils";
import { inter } from "../../../public/fonts";
import { Toaster } from "sonner";
import { Suspense } from "react";
import AuthModal from "@/components/auth/auth-modal";
import { ApplicationProvider } from "@/context/application-context";
import NextTopLoader from "nextjs-toploader";
import initTranslations from "../i18n";
import TranslationsProvider from "@/context/translations-provider";
import MapProvider from "@/context/map-provider";

export const metadata: Metadata = {
  title: {
    template: "%s | GetTranzport",
    default: "GetTranzport - Travel Made Simple & Reliable",
  },
  description: "Travel Made Simple & Reliable",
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

  return (
    <html>
      <body className={cn("font-inter antialiased", inter.variable)}>
        <TranslationsProvider
          resources={resources}
          locale={locale}
          namespaces={i18nNamespaces}
        >
          <ApplicationProvider>
            <MapProvider>
              <NextTopLoader showSpinner={false} />
              {children}
              <Suspense>
                <AuthModal />
              </Suspense>
              <Toaster position="top-right" />
            </MapProvider>
          </ApplicationProvider>
        </TranslationsProvider>
      </body>
    </html>
  );
}
