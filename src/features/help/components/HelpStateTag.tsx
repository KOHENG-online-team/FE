import { useTranslation } from "react-i18next";
import type { HelpRequestState } from "../api";

// 대기중·답변중·채택됨 파랑은 아직 색상 토큰이 없어 Figma 값을 예외로 사용 (docs/design-system.md)
export type HelpTagState = HelpRequestState | "ACCEPTED";

const STATE_STYLE: Record<HelpTagState, string> = {
  WAITING: "bg-[#c4ebfe] text-[#0090fe]",
  ANSWERING: "bg-[#c4ebfe] text-[#0090fe]",
  CLOSED: "bg-gray-20 text-gray-50",
  ACCEPTED: "bg-[#c4ebfe] text-[#0090fe]",
};

interface HelpStateTagProps {
  state: HelpTagState;
}

// Figma는 폭 고정(53px)이지만 영어처럼 긴 문구가 넘치지 않게 최소 폭으로 둠
function HelpStateTag({ state }: HelpStateTagProps) {
  const { t } = useTranslation();
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 min-w-13.25 px-2 py-1 rounded-full backdrop-blur-sm text-label-1 font-semibold leading-[1.2] whitespace-nowrap ${STATE_STYLE[state]}`}
    >
      {t(`help.state.${state}`)}
    </span>
  );
}

export default HelpStateTag;
