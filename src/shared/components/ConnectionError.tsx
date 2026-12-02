import GlassButton from "./GlassButton";

interface ConnectionErrorProps {
  onRetry: () => void;
}

// TODO: 정식 디자인이 나오면 교체 (현재는 임시 화면)
/** 네트워크 오류로 필요한 정보를 불러오지 못했을 때 보여주는 화면 */
function ConnectionError({ onRetry }: ConnectionErrorProps) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gray-10 px-6 text-center">
      <p className="text-[1.125rem] font-bold text-gray-90">
        인터넷 연결을 확인해 주세요
      </p>
      <p className="text-[0.875rem] text-gray-70">
        연결되면 자동으로 다시 불러와요
      </p>
      <GlassButton label="다시 시도" className="relative h-12 px-6" onClick={onRetry} />
    </div>
  );
}

export default ConnectionError;
