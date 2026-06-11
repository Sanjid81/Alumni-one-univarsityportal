"use client";

import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";

interface PaginationProps {
  showing: number;
  total: number;
  entityLabel?: string;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

function PageButton({
  page,
  isActive,
  onClick,
}: {
  page: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex size-8 items-center justify-center rounded-md text-caption-2 normal-case tracking-wide text-gray-10",
        isActive && "bg-border",
      )}
    >
      {page}
    </button>
  );
}

function buildPageRange(currentPage: number, totalPages: number): number[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  let start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, start + 4);

  if (end - start < 4) {
    start = Math.max(1, end - 4);
  }

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export function Pagination({
  showing,
  total,
  entityLabel = "Applicants",
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = buildPageRange(currentPage, totalPages);
  const showEllipsis = totalPages > 5 && pages[pages.length - 1] < totalPages - 1;

  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <p className="text-body-2 text-gray-5">
        Showing {showing} of {total} {entityLabel}
      </p>

      <nav className="flex items-center gap-1" aria-label="Pagination">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="flex items-center gap-1 rounded-md py-2 pl-2.5 pr-4 text-body-3 text-gray-10 disabled:opacity-40"
        >
          <ChevronLeft className="size-4" strokeWidth={1.5} />
          Previous
        </button>

        {pages.map((page) => (
          <PageButton
            key={page}
            page={page}
            isActive={page === currentPage}
            onClick={() => onPageChange(page)}
          />
        ))}

        {showEllipsis && (
          <span className="flex size-8 items-center justify-center text-gray-5">
            <MoreHorizontal className="size-4" />
          </span>
        )}

        {totalPages > 5 && pages[pages.length - 1] !== totalPages && (
          <PageButton
            page={totalPages}
            isActive={currentPage === totalPages}
            onClick={() => onPageChange(totalPages)}
          />
        )}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="flex items-center gap-1 rounded-md py-2 pl-4 pr-2.5 text-body-3 text-gray-10 disabled:opacity-40"
        >
          Next
          <ChevronRight className="size-4" strokeWidth={1.5} />
        </button>
      </nav>
    </div>
  );
}

export { buildPageRange };
