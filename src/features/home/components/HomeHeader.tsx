import { useEffect, useRef, type RefObject } from "react";
import { formatMonth, months } from "../homeData";
import SocialTabs from "../../../shared/components/SocialTabs";

interface HomeHeaderProps {
  selectedMonth: number;
  onSelectMonth: (month: number) => void;
  monthRefs: RefObject<Record<number, HTMLButtonElement | null>>;
  onOpenMyPage?: () => void;
}

function HomeHeader({
  selectedMonth,
  onSelectMonth,
  monthRefs,
  onOpenMyPage,
}: HomeHeaderProps) {
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = tabsRef.current;
    const button = monthRefs.current[selectedMonth];
    if (!container || !button) return;

    container.scrollTo({
      left:
        button.offsetLeft - container.clientWidth / 2 + button.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [selectedMonth, monthRefs]);

  return (
    <div className="absolute inset-x-4 top-20.5 flex flex-col gap-6">
      <SocialTabs active="social" onOpenMyPage={onOpenMyPage} />
      <div
        ref={tabsRef}
        className="month-tabs flex items-center gap-12 w-full overflow-x-auto text-heading-2 font-semibold text-center"
      >
        {months.map((month) => (
          <button
            key={month}
            type="button"
            ref={(el) => {
              monthRefs.current[month] = el;
            }}
            onClick={() => onSelectMonth(month)}
            className={`shrink-0 whitespace-nowrap ${
              month === selectedMonth ? "text-gray-100" : "text-gray-40"
            }`}
          >
            {formatMonth(month, "short")}
          </button>
        ))}
      </div>
    </div>
  );
}

export default HomeHeader;
