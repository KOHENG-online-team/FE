import GlassSurface from "./GlassSurface";
import Icon from "./Icon";

interface CheckButtonProps {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  // 비활성 모양이어도 눌렀을 때 안내(예: 입력해달라는 토스트)가 필요하면 넘김
  onDisabledClick?: () => void;
  className?: string;
}

function CheckButton({
  label,
  onClick,
  disabled = false,
  onDisabledClick,
  className = "",
}: CheckButtonProps) {
  return (
    <button
      type="button"
      onClick={disabled ? onDisabledClick : onClick}
      disabled={disabled && !onDisabledClick}
      aria-disabled={disabled}
      aria-label={label}
      className={`flex items-center justify-center size-10 rounded-full overflow-hidden ${
        disabled ? "bg-gray-20" : "shadow-[0_0.5rem_2.5rem_0_rgba(0,0,0,0.12)]"
      } ${className}`}
    >
      {!disabled && <GlassSurface variant="primary" />}
      <Icon
        name="check"
        size="M"
        className={`relative ${disabled ? "text-gray-50" : "text-white"}`}
      />
    </button>
  );
}

export default CheckButton;
