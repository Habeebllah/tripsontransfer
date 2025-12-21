"use client";

import usePagination, { PaginatedResult } from "@/hooks/use-pagination";
import Pagination from "@/components/ui/pagination/pagination";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import BaseButton from "@/components/ui/buttons/base-button";
import { ArrowDownLeft } from "lucide-react";

export default function PaginatedArticleClient({
  paginatedData,
}: {
  paginatedData: PaginatedResult<Article>;
}) {
  const pagination = usePagination(paginatedData);

  return (
    <div className="w-full space-y-6">
      <div className="mt-6 grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {paginatedData.data.map((article) => (
          <div
            key={article.id}
            className="col-start border-Grey-200 w-full gap-6 overflow-hidden rounded-2xl border"
          >
            <div className="bg-Grey-25 flex-center relative h-40 w-full overflow-hidden rounded-t-2xl md:h-60">
              <Image
                src={article.featured_image_url}
                alt={`${article.title} image`}
                fill
              />
            </div>
            <div className="col-start w-full gap-3 p-4">
              <h2 className="text-xl font-bold md:text-2xl">{article.title}</h2>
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

      <Pagination {...pagination} />
    </div>
  );
}
