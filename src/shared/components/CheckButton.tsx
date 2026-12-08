import GlassSurface from "./GlassSurface";
import Icon from "./Icon";

interface CheckButtonProps {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

function CheckButton({ label, onClick, disabled = false, className = "" }: CheckButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`flex items-center justify-center size-10 rounded-full overflow-hidden ${
        disabled ? "bg-gray-20" : "shadow-[0px_8px_40px_0px_rgba(0,0,0,0.12)]"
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
