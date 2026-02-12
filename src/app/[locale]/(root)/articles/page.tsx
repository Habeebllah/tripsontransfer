import ArticleCards from "@/components/main/articles/article-cards";
import ArticleHeader from "@/components/main/articles/article-header";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "For Articles",
};

export default function Page(props: {
  searchParams: Promise<{
    page?: string;
  }>;
}) {
  const { page } = use(props.searchParams);

  return (
    <main>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="col-center w-full gap-6 text-center">
            <ArticleHeader />

            <ArticleCards page={Number(page ?? 1)} />
          </div>
        </div>
      </section>
    </main>
  );
}
