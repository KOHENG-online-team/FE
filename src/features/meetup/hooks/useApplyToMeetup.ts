import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createApplication, type Application } from "../api";
import { applicationKeys, meetupKeys } from "../queryKeys";

/** 모임 참가 신청 */
export function useApplyToMeetup() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createApplication,
    onSuccess: async (application) => {
      // 진행 중이던 이전 조회가 덮어쓰지 않도록 취소하고, 다시 조회가 실패해도 신청 상태가 보이게 바로 반영
      await queryClient.cancelQueries({ queryKey: applicationKeys.mine });
      queryClient.setQueryData<Application[]>(applicationKeys.mine, (prev) => [
        ...(prev ?? []),
        application,
      ]);
      void queryClient.invalidateQueries({ queryKey: applicationKeys.mine });
      // 참가 인원·신청 가능 여부 갱신
      void queryClient.invalidateQueries({ queryKey: meetupKeys.all });
    },
  });
}
