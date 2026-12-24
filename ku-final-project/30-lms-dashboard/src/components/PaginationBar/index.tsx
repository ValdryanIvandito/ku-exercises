import { DropdownMenu } from "radix-ui";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationPage,
  PaginationEllipsis,
} from "@/components/PaginationBar/Pagination";

import {
  getStartRow,
  getEndRow,
  getTotalPages,
  getCurrentPage,
  getPaginationItems,
  getPreviousOffset,
  getNextOffset,
} from "@/utils/pagination";

import IconChevronDown from "@/assets/images/icon-chevron-down.svg";

interface PaginationBarProps {
  rowPerPageOptions: number[];
  offset: number;
  limit: number;
  totalRows: number;
  disabled?: boolean;
  onOffsetChange: (offset: number) => void;
  onLimitChange: (limit: number) => void;
}

const PaginationBar = ({
  rowPerPageOptions,
  offset,
  limit,
  totalRows,
  disabled,
  onOffsetChange,
  onLimitChange,
}: PaginationBarProps) => {
  const startRow = totalRows === 0 ? 0 : getStartRow(offset);
  const endRow = getEndRow(offset, limit, totalRows);

  const totalPages = getTotalPages(totalRows, limit);
  const currentPage = getCurrentPage(offset, limit);

  const isFirstPage = currentPage <= 1;
  const isLastPage = totalPages === 0 || currentPage >= totalPages;

  const paginationItems = getPaginationItems({ totalPages, currentPage });

  return (
    <div className="border-color-bdr-default gap-2.5 rounded-b-lg border-y p-5 lg:flex lg:items-center lg:justify-between">
      {/* SET LIMIT (ROW PER PAGE) */}
      <div className="mb-3 flex items-center justify-between gap-2.5 lg:mb-0">
        <div className="text-body-default text-color-txt-muted hidden lg:block">
          Rows per page
        </div>

        <div className="border-color-bdr-default flex items-center justify-center rounded-sm border">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild disabled={disabled}>
              <div className="hover:bg-color-bg-surface-hover flex cursor-pointer items-center justify-center gap-2.5 px-2.5 py-1.5">
                <div className="text-caption-default text-color-txt-primary">
                  {limit}
                </div>
                <div className="items-center justify-center rounded-sm">
                  <img src={IconChevronDown} />
                </div>
              </div>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                className="border-color-bdr-default bg-color-bg-canvas z-1 flex w-28 flex-col justify-center rounded-sm border px-2.5 shadow-sm"
                sideOffset={5}
                side="top"
                align="start"
              >
                {rowPerPageOptions.map((value) => {
                  return (
                    <DropdownMenu.Item
                      key={value}
                      onSelect={() => onLimitChange(value)}
                      disabled={disabled}
                      className="text-caption-default data-highlighted:bg-color-bg-surface-hover flex cursor-pointer items-center gap-2 rounded-sm p-1.5"
                    >
                      <span className="pl-5">{value}</span>
                    </DropdownMenu.Item>
                  );
                })}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>

      {/* PAGINATION */}
      <div className="flex items-center justify-between">
        <div className="text-color-txt-muted text-body-default hidden lg:block">
          {startRow} - {endRow} of {totalRows}
        </div>

        <div className="text-body-default-md text-color-txt-muted">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  className="hover:text-color-icn-primary text-color-icn-muted h-7 w-7 cursor-pointer"
                  onClick={() =>
                    onOffsetChange(getPreviousOffset(offset, limit))
                  }
                  disabled={disabled || isFirstPage}
                />
              </PaginationItem>

              {paginationItems.map((item, index) =>
                item === "ellipsis" ? (
                  <PaginationItem
                    key={`ellipsis-${index}`}
                    className="flex h-7 w-7 items-center justify-center"
                  >
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem
                    key={item}
                    className="flex h-7 w-7 items-center justify-center"
                  >
                    <PaginationPage
                      onClick={() => onOffsetChange((item - 1) * limit)}
                      label={String(item)}
                      disabled={disabled}
                      isActive={item === currentPage}
                    />
                  </PaginationItem>
                ),
              )}

              <PaginationItem>
                <PaginationNext
                  className="hover:text-color-icn-primary text-color-icn-muted h-7 w-7 cursor-pointer"
                  onClick={() =>
                    onOffsetChange(getNextOffset(offset, limit, totalPages))
                  }
                  disabled={disabled || isLastPage}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
};

export default PaginationBar;
