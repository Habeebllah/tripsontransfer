"use client";

import { cn } from "@/lib/utils";
import { Button } from "../button";

export default function Pagination({
  currentPage,
  totalPages,
  handlePrev,
  handleNext,
  goToPageNumber,
  isPending,
}: {
  currentPage: number;
  totalPages: number;
  handlePrev: () => void;
  handleNext: () => void;
  goToPageNumber: (page: number) => void;
  isPending: boolean;
}) {
  if (totalPages <= 1) return null;

  const isPrevDisabled = currentPage <= 1 || isPending;
  const isNextDisabled = currentPage >= totalPages || isPending;

  const MAX_VISIBLE = 5;
  const start = Math.max(1, currentPage - Math.floor(MAX_VISIBLE / 2));
  const end = Math.min(totalPages, start + MAX_VISIBLE - 1);

  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <div className="flex items-center justify-center gap-2 pt-6">
      <Button variant="outline" disabled={isPrevDisabled} onClick={handlePrev}>
        Prev
      </Button>

      {start > 1 && (
        <>
          <Button
            variant="outline"
            onClick={() => goToPageNumber(1)}
            disabled={isPending}
          >
            1
          </Button>
          <span className="text-muted-foreground px-1">…</span>
        </>
      )}

      {pages.map((page) => (
        <Button
          key={page}
          onClick={() => goToPageNumber(page)}
          disabled={isPending}
          variant={page === currentPage ? "default" : "outline"}
          className={cn(
            "min-w-9",
            page === currentPage && "pointer-events-none",
          )}
        >
          {page}
        </Button>
      ))}

      {end < totalPages && (
        <>
          <span className="text-muted-foreground px-1">…</span>
          <Button
            variant="outline"
            onClick={() => goToPageNumber(totalPages)}
            disabled={isPending}
          >
            {totalPages}
          </Button>
        </>
      )}

      <Button variant="outline" disabled={isNextDisabled} onClick={handleNext}>
        Next
      </Button>
    </div>
  );
}
