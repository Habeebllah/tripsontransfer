"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useTransition } from "react";

export interface PaginatedResult<T> {
  data: T[];
  totalCount: number;
  totalPages: number;
  pageSize: number;
  currentPage: number;
}

export interface UsePaginationResult {
  currentPage: number;
  totalPages: number;
  handlePrev: () => void;
  handleNext: () => void;
  goToPageNumber: (pageNumber: number) => void;
  isPending: boolean;
}

export default function usePagination<T>(
  paginatedData: PaginatedResult<T>,
): UsePaginationResult {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const { currentPage, totalPages } = paginatedData;

  const createPageURL = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    return `${pathname}?${params.toString()}`;
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      startTransition(() => {
        router.replace(createPageURL(currentPage - 1));
      });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      startTransition(() => {
        router.replace(createPageURL(currentPage + 1));
      });
    }
  };

  const goToPageNumber = (page: number) => {
    if (page !== currentPage && page >= 1 && page <= totalPages) {
      startTransition(() => {
        router.replace(createPageURL(page));
      });
    }
  };

  return {
    currentPage,
    totalPages,
    handlePrev,
    handleNext,
    goToPageNumber,
    isPending,
  };
}
