import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  usersApi,
  type StudentVerificationEvidenceType,
} from "../../../shared/api";
import { userKeys } from "../../../shared/api/queryKeys";

export function useSubmitStudentVerification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      evidenceType,
      image,
    }: {
      evidenceType: StudentVerificationEvidenceType;
      image: File;
    }) => usersApi.submitStudentVerification(evidenceType, image),
    // 인증 상태(승인 대기)가 바뀌어서 내 정보 갱신
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: userKeys.me });
    },
  });
}
