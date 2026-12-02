import { useMutation } from "@tanstack/react-query";
import { usersApi } from "../../../shared/api";

/** 회원 탈퇴. 캐시 정리는 이후 logout()에서 함 */
export function useDeleteAccount() {
  return useMutation({
    mutationFn: usersApi.deleteAccount,
  });
}
