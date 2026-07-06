import { useEffect, useRef, type RefObject } from "react";
import { months } from "../../pages/home/homeData";
import myProfileIcon from "../../assets/imgs/home/myprofile.svg";

interface HomeHeaderProps {
  selectedMonth: string;
  onSelectMonth: (month: string) => void;
  monthRefs: RefObject<Record<string, HTMLButtonElement | null>>;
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
    <div className="absolute left-4 top-20.5 w-89.5 flex flex-col gap-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4.25 text-[1.875rem] font-bold whitespace-nowrap">
          <p className="text-[#18181a]">소셜링</p>
          <p className="text-[#8d96a3] opacity-60">학교소식</p>
        </div>
        <button
          type="button"
          onClick={onOpenMyPage}
          className="flex items-center justify-center size-10 shrink-0"
        >
          <img src={myProfileIcon} alt="마이페이지" className="size-6" />
        </button>
      </div>
      <div
        ref={tabsRef}
        className="month-tabs flex items-center gap-12 w-full overflow-x-auto text-[1.25rem] font-semibold text-center"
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
              month === selectedMonth ? "text-[#18181a]" : "text-[#cdd1da]"
            }`}
          >
            {month}
          </button>
        ))}
      </div>
    </div>
  );
}

export default HomeHeader;
