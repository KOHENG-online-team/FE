interface CountryFlagProps {
  nationalityCode: string | null;
  /** px */
  size: number;
  /** 위치 지정용. 크기는 size로만 정함 */
  className?: string;
}

// flag-icons CSS가 Tailwind 크기 클래스보다 우선 적용돼 정사각형이 깨져서 크기는 인라인 style로 지정
function CountryFlag({ nationalityCode, size, className = "" }: CountryFlagProps) {
  if (!nationalityCode) return null;

  return (
    <span
      role="img"
      aria-label={nationalityCode}
      className={`fi fi-${nationalityCode.toLowerCase()} fis rounded-full ${className}`}
      style={{ width: size, height: size, display: "block", lineHeight: 0 }}
    />
  );
}

export default CountryFlag;
