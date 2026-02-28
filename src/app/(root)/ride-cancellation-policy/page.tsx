import CancellationPolicyWrapper from "@/components/main/others/cancellation-policy-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GetTranzport – Ride Cancellation & No-Show POLICY",
};

export default function page() {
  return <CancellationPolicyWrapper />;
}
