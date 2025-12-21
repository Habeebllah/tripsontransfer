import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { mapToPaginatedResult } from "@/lib/pagination";
import { getAllBlogArticleApi } from "@/services/apis/blog.api";
import PaginatedArticleClient from "./paginated-article-client";

export default async function ArticleCards({ page }: { page?: number }) {
  const rsp = await getAllBlogArticleApi(page);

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

  const paginatedArticleData = mapToPaginatedResult(rsp.body, page ?? 1);

  return (
    <div className="w-full">
      {paginatedArticleData.data.length === 0 ? (
        <EmptyUI
          content="No articles found"
          descripton="All articles will show here"
          className="text-Grey-400 border-Grey-100"
        />
      ) : (
        <PaginatedArticleClient paginatedData={paginatedArticleData} />
      )}
    </div>
  );
}
