import { useEffect, useState } from "react";
import type { Meetup } from "../home/homeData";
import MeetupInfoCards from "./MeetupInfoCards";
// import Login from "../login/Login"; // 참가 신청 시 로그인 유도가 다시 필요해지면 복구
import chevronLeft from "../../assets/imgs/home/chevron-left.svg";
import {
  APPLICATION_STATUS_LABEL,
  useAppliedMeetups,
} from "../home/AppliedMeetupsContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/ToastProvider";
import { applicationsApi, ApiError } from "../../api";
import { copyText } from "../../lib/clipboard";

interface DetailProps {
  meetup: Meetup;
  onBack: () => void;
}

function Detail({ meetup, onBack }: DetailProps) {
  const detail = meetup.detail;
  // 참가 신청 시 로그인 오버레이를 띄우던 부분. 지금은 임시로 꺼둠 — 되돌리려면
  // 아래 주석 처리된 useState/Login 관련 줄들과 "react"의 useState import를 복구할 것
  // const [showLogin, setShowLogin] = useState(false);
  const { getStatus, applyToMeetup, refresh } = useAppliedMeetups();
  const { user } = useAuth();
  const { showToast: showGlobalToast } = useToast();
  // 이 화면의 토스트는 하단 버튼을 가리지 않도록 버튼 위에 띄움
  const showToast = (message: string) =>
    showGlobalToast(message, undefined, false, "above-action-bar");
  const [isApplying, setIsApplying] = useState(false);
  const status = getStatus(meetup.id);
  const applied = status !== null;
  // 모집완료 모임은 이전 활동 열람용이라 공유/신청 막음
  const isClosed = meetup.badge.variant === "closed";
  const applyDisabled = isClosed || applied || isApplying;

  // 상세 화면 진입 시 신청 상태 다시 조회 (어드민 입금 확인 → 참가 확정 반영)
  useEffect(() => {
    refresh();
  }, [meetup.id, refresh]);

  const handleApply = async () => {
    // setShowLogin(true); // 참가 신청과 함께 로그인을 다시 유도하고 싶으면 주석 해제
    if (isApplying) return;
    setIsApplying(true);
    try {
      // 입금자명 입력 모달 없이 계정 이름으로 자동 채움 (디자인 확정 전 임시)
      await applicationsApi.createApplication({
        meetupId: meetup.id,
        depositorName: user?.name ?? "",
      });
      applyToMeetup(meetup.id);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === "PROFILE_INCOMPLETE") {
          showToast("프로필을 먼저 완성해주세요.");
        } else if (error.code === "SCHOOL_VERIFICATION_REQUIRED") {
          showToast("학교 인증을 먼저 완료해주세요.");
        } else if (error.status === 409) {
          showToast(
            error.message === "This meetup is full."
              ? "정원이 마감됐어요."
              : "이미 신청한 모임이에요.",
          );
        } else {
          showToast("신청에 실패했어요. 다시 시도해주세요.");
        }
      } else {
        showToast("신청에 실패했어요. 다시 시도해주세요.");
      }
    } finally {
      setIsApplying(false);
    }
  };

  // 네이티브 공유 창 대신 모임 정보를 클립보드에 복사 (네이티브 플러그인 없이 동작하도록)
  const handleShare = async () => {
    if (!detail) return;
    const copied = await copyText(detail.shareText);
    showToast(copied ? "모임 정보를 복사했어요." : "복사에 실패했어요.");
  };

  return (
    <div className="relative w-full h-full bg-[#3f2b9a] overflow-hidden">
      <div className="absolute inset-0 overflow-y-auto overflow-x-clip">
        <div className="relative w-full h-107.75 shrink-0">
          <img
            src={meetup.image}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-60"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(63, 43, 154, 0) 0%, #3f2b9a 100%)",
            }}
          />

          <button
            type="button"
            onClick={onBack}
            className="absolute left-4 top-13.75 flex items-center justify-center size-12 rounded-full overflow-hidden backdrop-blur-sm"
            style={{
              boxShadow:
                "4px 8px 20px rgba(0,0,0,0.1), 0px 0px 40px rgba(0,0,0,0.1), 0px 0px 60px rgba(0,0,0,0.05)",
            }}
          >
            <div className="absolute inset-0 bg-white/65" />
            <div className="absolute inset-0 bg-[#dddddd] mix-blend-color-burn" />
            <div className="absolute inset-0 bg-[#f7f7f7] mix-blend-darken" />
            <img src={chevronLeft} alt="뒤로" className="relative size-8" />
          </button>

          <div className="absolute left-4 top-74.5 w-59 flex flex-col gap-3 items-start">
            <div
              className="flex flex-col gap-1.25 text-white font-bold w-full"
              style={{
                textShadow:
                  "4px 8px 20px rgba(0,0,0,0.1), 0px 0px 40px rgba(0,0,0,0.1), 0px 0px 60px rgba(0,0,0,0.05)",
              }}
            >
              <div className="flex items-center text-[1rem]">
                <p className="w-11.5 shrink-0 whitespace-nowrap">Week</p>
                <p className="whitespace-nowrap">{meetup.week}</p>
              </div>
              <p className="text-title-xl text-left text-white/80">
                {meetup.title}
              </p>
            </div>

            {meetup.badge.variant === "open" ? (
              <div className="flex gap-1 items-center px-[0.7rem] py-[0.5rem] rounded-xl bg-[#480701]">
                <div className="size-1 rounded-full bg-[#ff5a4b]" />
                <p className="text-[0.875rem] font-bold text-[#ff5a4b] whitespace-nowrap">
                  {meetup.badge.label}
                </p>
              </div>
            ) : (
              <div className="flex items-center px-[0.7rem] py-[0.5rem] rounded-xl bg-white/20 backdrop-blur-sm">
                <p className="text-[0.875rem] font-bold text-white/60 whitespace-nowrap">
                  {meetup.badge.label}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 정보 카드 */}
        {detail && <MeetupInfoCards detail={detail} />}
      </div>

      {/* 하단 액션 바 */}
      <div className="absolute inset-x-0 bottom-0 min-h-26.5 bg-white/60 backdrop-blur-sm flex flex-col justify-end items-center pt-5 pb-[max(3rem,calc(env(safe-area-inset-bottom)+1rem))] px-4">
        <div className="flex gap-2 items-center w-full">
          <button
            type="button"
            onClick={isClosed ? undefined : handleShare}
            disabled={isClosed}
            className="relative flex-[8.5_1_0%] min-w-0 max-w-[8.5rem] h-[3rem] flex items-center justify-center gap-1 px-5 py-1.5 rounded-full overflow-hidden backdrop-blur-[20px] backdrop-saturate-180 text-[1.0625rem] font-medium"
            style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
          >
            <div className="absolute inset-0 bg-white/65" />
            <div className="absolute inset-0 bg-[#dddddd] mix-blend-color-burn" />
            <div className="absolute inset-0 bg-[#f7f7f7] mix-blend-darken" />
            <span
              className={`relative text-[1.0625rem] leading-none font-medium not-italic text-center text-[#1a1a1a] mix-blend-plus-darker ${isClosed ? "opacity-40" : ""}`}
            >
              모임 공유
            </span>
          </button>
          <button
            type="button"
            onClick={applyDisabled ? undefined : handleApply}
            disabled={applyDisabled}
            className="relative isolate flex-[13.5_1_0%] min-w-0 max-w-[13.5rem] h-[3rem] flex items-center justify-center gap-1 px-4 py-1.5 rounded-[62.5rem] overflow-hidden backdrop-blur-[20px] backdrop-saturate-180 text-[1.0625rem] font-medium"
            style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
          >
            <div className="absolute inset-0 bg-white/75" />
            <div className="absolute inset-0 bg-white mix-blend-saturation" />
            <div className="absolute inset-0 bg-white mix-blend-plus-lighter" />
            <div className="absolute inset-0 bg-[#999999] mix-blend-overlay" />
            <div className="absolute inset-0 bg-[#0091ff] mix-blend-plus-darker" />
            <span
              className={`relative leading-none text-white ${applyDisabled ? "opacity-60" : ""}`}
            >
              {/* 시작 시각이 지난 모임은 신청 이력과 상관없이 모집완료.
                  정원 마감(시작 전)은 내 신청 이력이 있으면 입금 확인 대기중/참가 확정 등 상태를 보여줌 */}
              {meetup.isPast
                ? "모집완료"
                : status
                  ? APPLICATION_STATUS_LABEL[status]
                  : isClosed
                    ? "모집완료"
                    : isApplying
                      ? "신청 중..."
                      : "참가 신청하기"}
            </span>
          </button>
        </div>
      </div>

      {/* {showLogin && <Login onBack={() => setShowLogin(false)} />} */}
    </div>
  );
}

export default Detail;
