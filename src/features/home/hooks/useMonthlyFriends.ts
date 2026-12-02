import { useQuery } from "@tanstack/react-query";
import { getMonthlyFriends } from "../api";
import { homeKeys } from "../queryKeys";

/** 이달의 친구 (새 친구·다시 만난 친구) */
export function useMonthlyFriends(year: number, month: number) {
  return useQuery({
    queryKey: homeKeys.monthlyFriends(year, month),
    queryFn: () => getMonthlyFriends(year, month),
  });
}
