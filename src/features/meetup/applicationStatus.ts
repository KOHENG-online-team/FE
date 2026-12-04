import type { ApplicationStatus } from "../../shared/api";
import type { Application } from "./api";

// CANCELLED는 신청 상태 조회에서 빠져 실제로 쓰이지 않음
export const APPLICATION_STATUS_LABEL_KEY = {
  PENDING_DEPOSIT: "meetup.statusPendingDeposit",
  CONFIRMED: "meetup.statusConfirmed",
  COMPLETED: "meetup.statusCompleted",
  CANCELLED: "meetup.apply",
} as const satisfies Record<ApplicationStatus, string>;

// 취소된 신청은 재신청 가능하므로 제외
export function toStatusByMeetupId(
  applications: Application[],
): Map<string, ApplicationStatus> {
  // createdAt 오름차순으로 쌓아 같은 모임에 여러 건이면 최근 신청이 남게 함
  const sorted = [...applications].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );
  const statusByMeetupId = new Map<string, ApplicationStatus>();
  for (const application of sorted) {
    if (application.status === "CANCELLED") {
      statusByMeetupId.delete(application.meetupId);
    } else {
      statusByMeetupId.set(application.meetupId, application.status);
    }
  }
  return statusByMeetupId;
}
