import { useInfiniteQuery } from "@tanstack/react-query";
import { getHelpAnswers } from "../api";
import { helpKeys } from "../queryKeys";

const PAGE_SIZE = 20;

export function useHelpAnswers(requestId: string) {
  return useInfiniteQuery({
    queryKey: helpKeys.answers(requestId),
    queryFn: ({ pageParam }) => getHelpAnswers(requestId, { page: pageParam, limit: PAGE_SIZE }),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page * last.limit < last.total ? last.page + 1 : undefined,
    enabled: !!requestId,
  });
}
