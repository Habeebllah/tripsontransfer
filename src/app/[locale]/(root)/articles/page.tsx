import ArticleCards from "@/components/main/articles/article-cards";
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
            <div className="col-center gap-2">
              <h4 className="text-Green-400 text-center text-lg font-bold uppercase md:text-xl">
                LATEST ARTICLES
              </h4>
              <h1 className="text-4xl font-bold md:text-5xl">
                Stay informed with the latest
              </h1>
            </div>

            <ArticleCards page={Number(page ?? 1)} />
          </div>
        </div>
      </section>
    </main>
  );
}
