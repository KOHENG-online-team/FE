import type { ReactNode } from "react";

interface ActionSheetButton {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "default" | "destructive";
  /** 지정하면 버튼 대신 이 내용을 같은 자리에 렌더링 (예: 닉네임 인라인 편집 input) */
  renderCustom?: () => ReactNode;
}

interface ActionSheetProps {
  buttons: ActionSheetButton[];
  exiting?: boolean;
  animationDelay?: string;
  /** 온보딩처럼 지연 등장/퇴장 애니메이션 없이, 클릭 즉시 뜨고 즉시 닫히게 할 때 사용 */
  instant?: boolean;
}

const buttonTextColor: Record<NonNullable<ActionSheetButton["variant"]>, string> = {
  primary: "text-[#0088ff]",
  default: "text-black",
  destructive: "text-[#ff3b30]",
};

function ActionSheet({
  buttons,
  exiting,
  animationDelay,
  instant,
}: ActionSheetProps) {
  return (
    <div
      className={`action-sheet absolute left-[4.4%] right-[4.4%] bottom-[max(3%,calc(env(safe-area-inset-bottom)+1rem))] p-[0.875rem] flex flex-col gap-[0.625rem] rounded-[2.125rem] shadow-[0px_0.5rem_2.5rem_0px_rgba(0,0,0,0.12)] ${exiting ? 'exiting' : ''}`}
      style={
        instant
          ? { animation: "none", opacity: 1 }
          : animationDelay
            ? { animationDelay }
            : undefined
      }
    >
      {buttons.map((btn, i) =>
        btn.renderCustom ? (
          <div key={i} className="h-[3rem] w-full">
            {btn.renderCustom()}
          </div>
        ) : (
          <button
            key={i}
            onClick={btn.onClick}
            className={`h-[3rem] w-full rounded-full bg-[rgba(120,120,128,0.16)] text-[1.0625rem] font-medium ${
              buttonTextColor[btn.variant ?? "default"]
            }`}
          >
            {btn.label}
          </button>
        ),
      )}
    </div>
  );
}

export default ActionSheet;
