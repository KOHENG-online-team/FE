import { useInfiniteQuery } from "@tanstack/react-query";
import { getHelpRequests } from "../api";
import { helpKeys } from "../queryKeys";

const PAGE_SIZE = 20;

export function useHelpRequests({ mine, enabled = true }: { mine: boolean; enabled?: boolean }) {
  return useInfiniteQuery({
    queryKey: helpKeys.requests(mine),
    queryFn: ({ pageParam }) =>
      getHelpRequests({ page: pageParam, limit: PAGE_SIZE, ...(mine && { mine }) }),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page * last.limit < last.total ? last.page + 1 : undefined,
    enabled,
  });
}
