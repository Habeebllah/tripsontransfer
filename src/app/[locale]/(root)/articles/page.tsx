import ArticlesSection from "@/components/main/articles/articles-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Articles",
};

export default function page() {
  return (
    <main>
      <ArticlesSection />
    </main>
  );
}
