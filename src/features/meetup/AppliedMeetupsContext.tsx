import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { applicationsApi, type ApplicationStatus } from "../../shared/api";
import { useAuth } from "../../shared/context/AuthContext";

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
  /** 서버에서 내 신청 목록을 다시 불러옴 (화면 진입 시 등) */
  refresh: () => void;
}

const AppliedMeetupsContext =
  createContext<AppliedMeetupsContextValue | null>(null);

export function AppliedMeetupsProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [statusByMeetupId, setStatusByMeetupId] = useState<
    Map<string, ApplicationStatus>
  >(new Map());
  // 요청이 겹칠 때 늦게 도착한 이전 응답이 최신 상태를 덮어쓰지 않도록 요청 번호로 구분
  const requestIdRef = useRef(0);

  const refresh = useCallback(() => {
    // 로그아웃 시 다른 계정의 신청 이력이 남아있지 않도록 초기화
    if (!isAuthenticated) {
      requestIdRef.current += 1;
      setStatusByMeetupId(new Map());
      return;
    }

    const requestId = ++requestIdRef.current;

    applicationsApi
      .getMyApplications()
      .then((applications) => {
        if (requestId !== requestIdRef.current) return;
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
  }, [isAuthenticated]);

  // 로그인/로그아웃 시 조회
  useEffect(() => {
    refresh();
  }, [refresh]);

  // 앱이 백그라운드에서 다시 화면에 나올 때 조회 - 어드민 입금 확인 등 서버 쪽 상태 변경 반영용.
  // iOS는 앱을 닫아도 WebView가 살아 있는 경우가 많아 처음 한 번만 조회하면 예전 상태가 계속 남음
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [refresh]);

  const applyToMeetup = (id: string) => {
    // 신청 전에 시작된 조회 응답에는 이번 신청이 없어서 덮어쓰지 않도록 무시 처리
    requestIdRef.current += 1;
    setStatusByMeetupId((prev) =>
      new Map(prev).set(id, "PENDING_DEPOSIT"),
    );
  };

  const getStatus = (id: string) => statusByMeetupId.get(id) ?? null;

  return (
    <AppliedMeetupsContext.Provider
      value={{ getStatus, applyToMeetup, refresh }}
    >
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
