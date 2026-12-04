import { useQuery } from "@tanstack/react-query";
import { getMonthlyFriends } from "../api";
import { homeKeys } from "../queryKeys";

export function useMonthlyFriends(year: number, month: number) {
  return useQuery({
    queryKey: homeKeys.monthlyFriends(year, month),
    queryFn: () => getMonthlyFriends(year, month),
  });
}
