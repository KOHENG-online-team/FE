import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { applicationsApi, type ApplicationStatus } from "../../api";
import { useAuth } from "../../context/AuthContext";

/** CANCELLED는 getStatus가 반환하지 않아 실질적으로 쓰이지 않음 */
export const APPLICATION_STATUS_LABEL: Record<ApplicationStatus, string> = {
  PENDING_DEPOSIT: "입금 확인 대기중",
  CONFIRMED: "참가 확정",
  COMPLETED: "참여 완료",
  CANCELLED: "참가 신청하기",
};

interface AppliedMeetupsContextValue {
  /** 취소된 적 없는(재신청 가능하지 않은) 신청의 현재 상태. 신청 이력 없으면 null */
  getStatus: (id: string) => ApplicationStatus | null;
  applyToMeetup: (id: string) => void;
}

const AppliedMeetupsContext =
  createContext<AppliedMeetupsContextValue | null>(null);

export function AppliedMeetupsProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [statusByMeetupId, setStatusByMeetupId] = useState<
    Map<string, ApplicationStatus>
  >(new Map());

  useEffect(() => {
    // 로그아웃 시 다른 계정의 신청 이력이 남아있지 않도록 초기화
    if (!isAuthenticated) {
      setStatusByMeetupId(new Map());
      return;
    }

    let cancelled = false;

    applicationsApi
      .getMyApplications()
      .then((applications) => {
        if (cancelled) return;
        // createdAt 오름차순으로 쌓아서, 같은 모임에 여러 건이 있어도
        // 가장 최근 신청 상태가 최종적으로 남도록 함
        const sorted = [...applications].sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );
        const next = new Map<string, ApplicationStatus>();
        for (const application of sorted) {
          if (application.status === "CANCELLED") {
            next.delete(application.meetupId);
          } else {
            next.set(application.meetupId, application.status);
          }
        }
        setStatusByMeetupId(next);
      })
      .catch(() => {
        // 조회 실패해도 신청 자체는 서버가 중복 여부를 다시 판단하므로 조용히 무시
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const applyToMeetup = (id: string) => {
    setStatusByMeetupId((prev) =>
      new Map(prev).set(id, "PENDING_DEPOSIT"),
    );
  };

  const getStatus = (id: string) => statusByMeetupId.get(id) ?? null;

  return (
    <AppliedMeetupsContext.Provider value={{ getStatus, applyToMeetup }}>
      {children}
    </AppliedMeetupsContext.Provider>
  );
}

export function useAppliedMeetups() {
  const context = useContext(AppliedMeetupsContext);
  if (!context) {
    throw new Error(
      "useAppliedMeetups must be used within an AppliedMeetupsProvider",
    );
  }
  return context;
}
