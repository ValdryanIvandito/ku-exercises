import type {
  SuccessResponse,
  Meta,
} from "@/types/services/kodingUp/HttpResponse";

export const sortDataById = <T extends { id: string }>(
  data: SuccessResponse<T[], Meta> | undefined,
) => {
  return {
    data: data?.data.sort((a, b) => Number(a.id) - Number(b.id)),
    meta: data?.meta,
  };
};
