import PrivacyPolicyWrapper from "@/components/main/others/privacy-policy-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GetTranzport.com – Global Privacy Policy",
};

export default function Page() {
  return <PrivacyPolicyWrapper />;
}
