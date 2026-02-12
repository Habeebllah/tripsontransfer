"use client";
import { getI18nData } from "@/helpers/i18n-helper";
import { OperationsArticles } from "@/types/translation";
import { useTranslation } from "react-i18next";

export default function OperationsArticlesWrapper() {
  const { t } = useTranslation();
  const data = getI18nData<OperationsArticles>(t, "operations_articles", "s");

  if (!data) return null;

  return (
    <main>
      <section className="text-Grey-900 w-full py-16">
        <div className="col-start container gap-6">
          <header className="col-start gap-2">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl uppercase">
              {data.header.v1}
            </h1>
            <h2 className="text-lg font-bold md:text-xl uppercase">
              {data.header.v2}
            </h2>
          </header>

          {/* Article 1.1 */}
          <div className="col-start gap-2">
            <h3 className="text-lg font-bold">{data.article_1.s1_1.v1}</h3>
            <p className="text-sm font-normal md:text-base">
              {data.article_1.s1_1.v2}
            </p>
          </div>

          {/* Article 1.2 with List */}
          <div className="col-start gap-4">
            <div className="col-start gap-2">
              <h3 className="text-lg font-bold">{data.article_1.s1_2.v1}</h3>
              <p className="text-sm font-normal md:text-base">
                {data.article_1.s1_2.v2}
              </p>
            </div>
            <ul className="col-start list-disc gap-1 pl-4 md:pl-6">
              {data.article_1.s1_2.v3.map((item, idx) => (
                <li
                  key={idx}
                  className="text-sm font-normal md:text-base"
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              ))}
            </ul>
          </div>

          {/* Articles 2 through 16 */}
          {data.articles.map((article, index) => (
            <div key={index} className="col-start gap-2">
              <h3 className="text-lg font-bold uppercase">{article.v1}</h3>
              <p className="text-sm font-normal md:text-base">{article.v2}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}