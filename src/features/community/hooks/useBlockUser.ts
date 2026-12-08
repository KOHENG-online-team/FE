import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "../../../shared/api";
import { userKeys } from "../../../shared/api/queryKeys";
import { communityKeys } from "../queryKeys";

export function useBlockUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.blockUser,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: communityKeys.posts });
      void queryClient.invalidateQueries({ queryKey: userKeys.blocks });
    },
  });
}
