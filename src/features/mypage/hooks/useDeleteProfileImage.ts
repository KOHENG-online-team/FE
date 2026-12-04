import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "../../../shared/api";
import { userKeys } from "../../../shared/api/queryKeys";

export function useDeleteProfileImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.deleteProfileImage,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: userKeys.me }),
  });
}
