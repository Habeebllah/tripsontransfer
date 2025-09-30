import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { inter } from "../../public/fonts";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    template: "%s | Tripsontransfer",
    default: "Tripsontransfer ",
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
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
