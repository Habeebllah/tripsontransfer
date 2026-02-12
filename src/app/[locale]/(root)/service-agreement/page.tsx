import ServiceAgreementWrapper from "@/components/main/others/service-agreement-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Service Agreement",
};

export default function page() {
  return <ServiceAgreementWrapper />;
}
