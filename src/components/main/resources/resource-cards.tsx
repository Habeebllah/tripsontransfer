import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllBlogResourcesApi } from "@/services/apis/blog.api";
import PaginatedResourceClient from "./paginated-resource-client";
import { mapToPaginatedResult } from "@/lib/pagination";

export default async function ResourceCards({ page }: { page?: number }) {
  const rsp = await getAllBlogResourcesApi(page);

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

  const paginatedResourcesData = mapToPaginatedResult(rsp.body, page ?? 1);

  return (
    <div className="w-full">
      {paginatedResourcesData.data.length === 0 ? (
        <EmptyUI
          content="No resources found"
          descripton="All resources will show here"
          className="text-Grey-400 border-Grey-100"
        />
      ) : (
        <PaginatedResourceClient paginatedData={paginatedResourcesData} />
      )}
    </div>
  );
}
