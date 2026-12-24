import { useQuery } from "@tanstack/react-query";
import { KodingUpServices } from "@/services/kodingUp";
import { sortDataById } from "@/utils/sortDataById";
import type { GetOrganizationListParams } from "@/types/services/kodingUp/Organizations";

const QUERY_KEY = "organizations";

export const useOrganizationsList = (param: GetOrganizationListParams) => {
  const { data, isPending, isError, error } = useQuery({
    queryKey: [QUERY_KEY, param],
    queryFn: () => KodingUpServices.getOrganizationList(param),
    select: (res) => sortDataById(res),
  });

  return {
    data,
    isPending,
    isError,
    error,
  };
};
