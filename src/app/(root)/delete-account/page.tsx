import DeleteAccountSection from "@/components/main/landing/delete-account";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete Account",
  description:
    "Request deletion of your account and personal data.",
};

export default function Page() {
  return (
    <main>
      <DeleteAccountSection />
    </main>
  );
}
