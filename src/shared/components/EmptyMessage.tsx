interface EmptyMessageProps {
  message: string;
  className?: string;
}

// SubGnb 아래 남은 영역 가운데에 놓는 빈 목록 문구 (Figma 알림 빈 화면 기준)
function EmptyMessage({ message, className = "" }: EmptyMessageProps) {
  return (
    <div
      className={`absolute inset-x-0 top-25.75 bottom-0 flex items-center justify-center px-4 ${className}`}
    >
      <p className="text-label-1 text-gray-60 text-center">{message}</p>
    </div>
  );
}

export default EmptyMessage;
