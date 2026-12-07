import { useState, useEffect } from "react";
import type { HttpResponse } from "@/types/Http";

interface useQueryTestProps<T> {
  queryKey: string;
  queryFn: () => Promise<HttpResponse<T>>;
}

export const useQueryTest = <T>({ queryKey, queryFn }: useQueryTestProps<T>) => {
  const [data, setData] = useState<HttpResponse<T>>({
    data: [],
    meta: {},
  });
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    (async () => {
      setIsPending(true);
      const res = await queryFn();
      setData(res);
      setIsPending(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryKey]);

  return { data, isPending };
};
