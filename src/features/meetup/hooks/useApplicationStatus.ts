import { useQuery } from "@tanstack/react-query";
import type { ApplicationStatus } from "../../../shared/api";
import { useAuth } from "../../../shared/hooks/useAuth";
import { getMyApplications } from "../api";
import { applicationKeys } from "../queryKeys";
import { toStatusByMeetupId } from "../applicationStatus";

/** 내 신청 상태. 신청 이력이 없거나 취소했으면 null */
export function useApplicationStatus(
  meetupId: string,
): ApplicationStatus | null {
  const { isAuthenticated } = useAuth();
  const { data } = useQuery({
    queryKey: applicationKeys.mine,
    queryFn: getMyApplications,
    select: toStatusByMeetupId,
    enabled: isAuthenticated,
    // 어드민 입금 확인(입금 확인 대기중 → 참가 확정) 반영을 위해 화면에 들어올 때마다 다시 조회
    staleTime: 0,
  });
  return data?.get(meetupId) ?? null;
}
