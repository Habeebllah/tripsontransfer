import ArticleCards from "./article-cards";

export default function ArticlesSection() {
  return (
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

          <ArticleCards />
        </div>
      </div>
    </section>
  );
}
