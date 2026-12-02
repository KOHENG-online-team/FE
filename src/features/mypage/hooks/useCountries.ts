import { useQuery } from "@tanstack/react-query";
import type { Country } from "../../../shared/api";
import { getCountries } from "../api";
import { countryKeys } from "../queryKeys";

// 외국인 사용자가 많아 영문 국가명(name) 알파벳순으로 표시
const sortByName = (countries: Country[]) =>
  [...countries].sort((a, b) => a.name.localeCompare(b.name, "en"));

/** 국가 목록 */
export function useCountries() {
  return useQuery({
    queryKey: countryKeys.all,
    queryFn: getCountries,
    select: sortByName,
    // 거의 바뀌지 않는 데이터라 앱 실행 중에는 다시 조회하지 않음
    staleTime: Infinity,
  });
}
