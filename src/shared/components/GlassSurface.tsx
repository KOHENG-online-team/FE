// 버튼·입력창 배경에 까는 유리 효과 레이어. 부모에 relative(또는 absolute)와 overflow-hidden이 필요
interface GlassSurfaceProps {
  variant: "primary" | "secondary";
}

function GlassSurface({ variant }: GlassSurfaceProps) {
  if (variant === "primary") {
    return (
      <>
        <div className="absolute inset-0 bg-white/75" />
        <div className="absolute inset-0 bg-white mix-blend-saturation" />
        <div className="absolute inset-0 bg-white mix-blend-plus-lighter" />
        <div className="absolute inset-0 bg-[#999999] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[#0091ff] mix-blend-plus-darker" />
      </>
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-white/65" />
      <div className="absolute inset-0 bg-[#dddddd] mix-blend-color-burn" />
      <div className="absolute inset-0 bg-[#f7f7f7] mix-blend-darken" />
    </>
  );
}

export default GlassSurface;
