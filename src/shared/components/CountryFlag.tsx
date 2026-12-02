interface CountryFlagProps {
  /** ISO 3166-1 alpha-2 국가 코드 */
  nationalityCode: string | null;
  /** 정사각형 한 변 길이(px) */
  size: number;
  /** 위치 지정용 클래스 (absolute/left/top 등). 크기·모양은 size/style로 고정 */
  className?: string;
}

/**
 * flag-icons 패키지로 국기를 렌더링. 국적 코드가 없으면 아무것도 표시하지 않음.
 * flag-icons 자체 CSS(.fi { width: 1.333em }, line-height로 높이 결정)가 Tailwind
 * width/height 클래스보다 로드 순서상 우선 적용돼 정사각형이 깨지는 문제가 있어서,
 * 크기는 인라인 style로 강제한다.
 */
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
