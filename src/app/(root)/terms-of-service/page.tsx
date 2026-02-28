import TermsAndConditionsWrapper from "@/components/main/others/terms-and-conditions-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Terms and condition",
};

export default function page() {
  return <TermsAndConditionsWrapper />;
}
