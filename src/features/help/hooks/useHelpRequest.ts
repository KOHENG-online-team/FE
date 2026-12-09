import { useQuery } from "@tanstack/react-query";
import { getHelpRequest } from "../api";
import { helpKeys } from "../queryKeys";

export function useHelpRequest(id: string) {
  return useQuery({
    queryKey: helpKeys.detail(id),
    queryFn: () => getHelpRequest(id),
    enabled: !!id,
  });
}
