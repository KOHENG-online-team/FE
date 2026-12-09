import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteHelpAnswer } from "../api";
import { helpKeys } from "../queryKeys";

export function useDeleteHelpAnswer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteHelpAnswer,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: helpKeys.allRequests });
    },
  });
}
