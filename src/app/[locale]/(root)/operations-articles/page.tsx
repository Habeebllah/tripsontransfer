import OperationsArticlesWrapper from "@/components/main/others/operations-articles-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Operations Articles",
};

export default function page() {
  return <OperationsArticlesWrapper />;
}
