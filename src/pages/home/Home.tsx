import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeBackground from "../../components/home/HomeBackground";
import HomeHeader from "../../components/home/HomeHeader";
import MonthlyMeetups from "./MonthlyMeetups";
import EmptyMonthState from "./EmptyMonthState";
import AttendedMonthState from "./AttendedMonthState";
import { CURRENT_MONTH, monthlyAttendance } from "./homeData";

function Home() {
  const [selectedMonth, setSelectedMonth] = useState(CURRENT_MONTH);
  const monthRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const navigate = useNavigate();

  return (
    <div className="relative isolate w-full h-full bg-white overflow-hidden">
      <HomeBackground />
      <HomeHeader
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonth}
        monthRefs={monthRefs}
        onOpenMyPage={() => navigate("/mypage")}
      />

      {/* 컨텐츠: 이번 달 요약/카드 또는 빈 상태 */}
      <div
        className="absolute left-4 top-47.5 bottom-0 w-89.5 pt-5 pb-8 flex flex-col gap-9 items-start overflow-y-auto overflow-x-clip"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
          maskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
        }}
      >
        {selectedMonth === CURRENT_MONTH ? (
          <MonthlyMeetups
            onSelectMeetup={(meetup) => navigate(`/home/meetup/${meetup.id}`)}
          />
        ) : monthlyAttendance[selectedMonth] ? (
          <AttendedMonthState
            month={selectedMonth}
            {...monthlyAttendance[selectedMonth]}
          />
        ) : (
          <EmptyMonthState
            month={selectedMonth}
            onJoinCurrentMonth={() => setSelectedMonth(CURRENT_MONTH)}
          />
        )}
      </div>
    </div>
  );
}

export default Home;
