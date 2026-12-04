import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi, type PublicUser } from "../../../shared/api";
import { userKeys } from "../../../shared/api/queryKeys";

export function useUploadProfileImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.uploadProfileImage,
    // 응답이 수정된 내 정보라 다시 조회하지 않고 바로 반영
    onSuccess: (user: PublicUser) => {
      queryClient.setQueryData(userKeys.me, user);
    },
  });
}
