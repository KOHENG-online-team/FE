import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCommunityPost } from "../api";
import { communityKeys } from "../queryKeys";

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCommunityPost,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: communityKeys.posts });
    },
  });
}
