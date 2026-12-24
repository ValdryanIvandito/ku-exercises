// Note: This code was copy-pasted from https://ui.shadcn.com/docs/components/radix/pagination and has been modified

import * as React from "react";
import { cn } from "@/utils/ui/cn";
import IconChevronRight from "../Icon/IconChevronRight";
import IconChevronLeft from "../Icon/IconChevronLeft";

interface PaginationChildItem {
  className?: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  label?: string;
  disabled?: boolean;
  isActive?: boolean;
}

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex items-center gap-0.5", className)}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

function PaginationPrevious({
  className,
  onClick,
  disabled,
}: PaginationChildItem) {
  return (
    <button
      type="button"
      aria-label="Go to previous page"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex items-center justify-center disabled:opacity-50",
        className,
      )}
    >
      <IconChevronLeft />
    </button>
  );
}

function PaginationNext({ className, onClick, disabled }: PaginationChildItem) {
  return (
    <button
      type="button"
      aria-label="Go to next page"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex items-center justify-center disabled:opacity-50",
        className,
      )}
    >
      <IconChevronRight />
    </button>
  );
}

function PaginationPage({
  className,
  onClick,
  label,
  disabled,
  isActive,
}: PaginationChildItem) {
  return (
    <button
      type="button"
      aria-label={`Go to page ${label}`}
      aria-current={isActive ? "page" : undefined}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex items-center justify-center",
        isActive && "text-color-txt-primary",
        className,
      )}
    >
      {label}
    </button>
  );
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span>...</span>
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
};
