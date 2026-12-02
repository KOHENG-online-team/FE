import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "../../../shared/api";
import { communityKeys } from "../queryKeys";

/** 사용자 차단 */
export function useBlockUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.blockUser,
    onSuccess: () => {
      // 차단 결과가 목록에 반영되도록 갱신
      void queryClient.invalidateQueries({ queryKey: communityKeys.posts });
    },
  });
}
