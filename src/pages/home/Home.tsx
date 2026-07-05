import { useEffect, useRef, useState } from "react";
import HomeBackground from "../../components/home/HomeBackground";
import HomeHeader from "../../components/home/HomeHeader";
import MonthlyMeetups from "./MonthlyMeetups";
import EmptyMonthState from "./EmptyMonthState";
import AttendedMonthState from "./AttendedMonthState";
import Detail from "./Detail";
import { CURRENT_MONTH, monthlyAttendance, type Meetup } from "./homeData";

function Home() {
  const [selectedMonth, setSelectedMonth] = useState(CURRENT_MONTH);
  const [selectedMeetup, setSelectedMeetup] = useState<Meetup | null>(null);
  const monthRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    monthRefs.current[selectedMonth]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [selectedMonth]);

  if (selectedMeetup) {
    return (
      <Detail meetup={selectedMeetup} onBack={() => setSelectedMeetup(null)} />
    );
  }

  return (
    <div className="relative w-full h-full bg-white overflow-hidden">
      <HomeBackground />
      <HomeHeader
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonth}
        monthRefs={monthRefs}
      />

      {/* 컨텐츠: 이번 달 요약/카드 또는 빈 상태 */}
      <div
        className="absolute left-4 top-47.5 bottom-0 w-89.5 pt-5 pb-8 flex flex-col gap-9 items-start overflow-y-auto overflow-x-clip"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 3rem)",
          maskImage: "linear-gradient(to bottom, transparent 0, black 3rem)",
        }}
      >
        {selectedMonth === CURRENT_MONTH ? (
          <MonthlyMeetups onSelectMeetup={setSelectedMeetup} />
        ) : monthlyAttendance[selectedMonth] ? (
          <AttendedMonthState
            month={selectedMonth}
            {...monthlyAttendance[selectedMonth]}
          />
        ) : (
          <EmptyMonthState month={selectedMonth} />
        )}
      </div>
    </div>
  );
}

export default Home;
