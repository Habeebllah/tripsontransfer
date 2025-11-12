import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { inter } from "../../public/fonts";
import { Toaster } from "sonner";
import { Suspense } from "react";
import AuthModal from "@/components/auth/auth-modal";
import { ApplicationProvider } from "@/context/application-context";
import NextTopLoader from "nextjs-toploader";

export const metadata: Metadata = {
  title: {
    template: "%s | GetTranzport",
    default: "GetTranzport - Travel Made Simple & Reliable",
  },
  description: "Travel Made Simple & Reliable",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn("font-inter antialiased", inter.variable)}>
        <ApplicationProvider>
          <NextTopLoader showSpinner={false} />
          {children}
          <Suspense>
            <AuthModal />
          </Suspense>
          <Toaster position="top-right" />
        </ApplicationProvider>
      </body>
    </html>
  );
}
