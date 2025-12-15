import { Badge } from "@/components/ui/badge";
import BaseButton from "@/components/ui/buttons/base-button";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllBlogArticleApi } from "@/services/apis/blog.api";
import { ArrowDownLeft } from "lucide-react";
import Image from "next/image";

export default async function ArticleCards() {
  const rsp = await getAllBlogArticleApi();

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const articles = rsp.body.results;

  return (
    <div className="w-full">
      {articles.length === 0 ? (
        <EmptyUI
          content="No articles found"
          descripton="All articles will show here"
          className="text-Grey-400 border-Grey-100"
        />
      ) : (
        <div className="mt-6 grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <div
              key={article.id}
              className="col-start border-Grey-200 w-full gap-6 overflow-hidden rounded-2xl border"
            >
              <div className="bg-Grey-25 h-40 w-full overflow-hidden rounded-t-2xl md:h-60 flex-center relative">
                <Image
                  src={article.featured_image_url}
                  alt={`${article.title} image`}
                  fill
                />
              </div>
              <div className="col-start w-full gap-3 p-4">
                <h2 className="text-xl font-bold md:text-2xl">
                  {article.title}
                </h2>
                <p className="text-Grey-600 w-[336px] truncate text-base font-normal">
                  {article.excerpt}
                </p>
                <div className="flex w-full flex-wrap gap-3">
                  {article.tags.map((tag) => (
                    <Badge key={tag.id} variant="secondary">
                      {tag.name}
                    </Badge>
                  ))}
                </div>
                <BaseButton
                  href={`/articles/${article.slug}`}
                  className="border-Grey-100 text-Grey-900! flex-center hover:bg-Grey-200! mt-3 w-full gap-2 border bg-white! py-2!"
                >
                  <span>Read more</span>
                  <ArrowDownLeft className="rotate-180" />
                </BaseButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
