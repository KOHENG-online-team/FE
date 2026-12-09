import { useTranslation } from "react-i18next";
import GlassSurface from "../../../shared/components/GlassSurface";

// TODO: 디자이너 확인 전 임시 연결. 입력창처럼 보이지만 누르면 답변 작성 화면으로 이동
function HelpAnswerPrompt({ onClick }: { onClick: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="absolute inset-x-0 bottom-0 min-h-26.5 bg-white/60 backdrop-blur flex flex-col justify-end items-center pt-5 pb-[max(3rem,calc(env(safe-area-inset-bottom)+1rem))] px-4">
      <button
        type="button"
        onClick={onClick}
        className="relative flex items-center w-full h-12 px-5 rounded-full overflow-hidden text-left shadow-[0_0.5rem_2.5rem_0_rgba(0,0,0,0.12)]"
      >
        <GlassSurface variant="secondary" />
        <span className="relative truncate text-[1.0625rem] font-medium text-gray-60">
          {t("help.answerPlaceholder")}
        </span>
      </button>
    </div>
  );
}

export default HelpAnswerPrompt;
