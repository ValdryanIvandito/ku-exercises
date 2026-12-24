import { useQuery } from "@tanstack/react-query";
import { KodingUpServices } from "@/services/kodingUp";
import type { GetStudentListParams } from "@/types/services/kodingUp/Students";

const QUERY_KEY = "students";

export const useStudentsList = (param: GetStudentListParams) => {
  const { data, isPending, isError, error } = useQuery({
    queryKey: [QUERY_KEY, param],
    queryFn: () => KodingUpServices.getStudentsList(param),
  });

  return {
    data,
    isPending,
    isError,
    error,
  };
};
