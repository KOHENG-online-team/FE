import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createHelpRequest } from "../api";
import { helpKeys } from "../queryKeys";

export function useCreateHelpRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createHelpRequest,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: helpKeys.allRequests });
    },
  });
}
