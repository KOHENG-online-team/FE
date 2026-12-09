import { useQuery } from "@tanstack/react-query";
import { useObjectUrl } from "../../../shared/hooks/useObjectUrl";
import { getHelpAttachment } from "../api";
import { helpKeys } from "../queryKeys";

export function useHelpAttachmentUrl(id: string) {
  const { data } = useQuery({
    queryKey: helpKeys.attachment(id),
    queryFn: () => getHelpAttachment(id),
    staleTime: Infinity,
  });
  return useObjectUrl(data);
}
