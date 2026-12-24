export const getTotalPages = (total: number, limit: number): number => {
  return Math.ceil(total / limit);
};

export const getStartRow = (offset: number) => {
  return offset + 1;
};

export const getEndRow = (offset: number, limit: number, total: number) => {
  return Math.min(offset + limit, total);
};

export const getLastOffset = (totalPages: number, limit: number) => {
  return (totalPages - 1) * limit;
};

export const getNextOffset = (
  offset: number,
  limit: number,
  totalPages: number,
): number => {
  const newOffset = offset + limit;

  if (newOffset > getLastOffset(totalPages, limit)) return offset;

  return newOffset;
};

export const getPreviousOffset = (offset: number, limit: number): number => {
  const newOffset = offset - limit;

  if (newOffset < 0) return offset;

  return newOffset;
};

export const getCurrentPage = (offset: number, limit: number) => {
  return offset / limit + 1;
};

type PaginationItemsOutput = number | "ellipsis";

interface GetPaginationItems {
  maxVisiblePages?: number;
  totalPages: number;
  currentPage: number;
}

export const getPaginationItems = ({
  maxVisiblePages = 4,
  totalPages,
  currentPage,
}: GetPaginationItems): PaginationItemsOutput[] => {
  if (totalPages <= 0) return [];

  if (totalPages <= maxVisiblePages + 1) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, "ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ];
};
