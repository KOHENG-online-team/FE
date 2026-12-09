import GlassSurface from "./GlassSurface";

interface GlassButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
}

function GlassButton({ label, onClick, className = "" }: GlassButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center rounded-[1.25rem] overflow-hidden backdrop-blur-[20px] backdrop-saturate-180 text-body font-medium ${className}`}
      style={{ boxShadow: "0 0.5rem 2.5rem 0 rgba(0,0,0,0.12)" }}
    >
      <GlassSurface variant="primary" />
      <span className="relative leading-none text-white">{label}</span>
    </button>
  );
}

export default GlassButton;
