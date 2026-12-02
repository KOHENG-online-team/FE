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
      className={`flex items-center justify-center rounded-[1.25rem] overflow-hidden backdrop-blur-[20px] backdrop-saturate-180 text-[1.0625rem] font-medium ${className}`}
      style={{ boxShadow: "0px 8px 40px 0px rgba(0,0,0,0.12)" }}
    >
      <div className="absolute inset-0 bg-white/75" />
      <div className="absolute inset-0 bg-white mix-blend-saturation" />
      <div className="absolute inset-0 bg-white mix-blend-plus-lighter" />
      <div className="absolute inset-0 bg-[#999999] mix-blend-overlay" />
      <div className="absolute inset-0 bg-[#0091ff] mix-blend-plus-darker" />
      <span className="relative leading-none text-white">{label}</span>
    </button>
  );
}

export default GlassButton;
