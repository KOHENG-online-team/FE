import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeBackground from "../../components/home/HomeBackground";
import HomeHeader from "../../components/home/HomeHeader";
import MonthlyMeetups from "./MonthlyMeetups";
import EmptyMonthState from "./EmptyMonthState";
import AttendedMonthState from "./AttendedMonthState";
import { CURRENT_MONTH, mapApiMeetupToCard, monthlyAttendance, type Meetup } from "./homeData";
import { homeApi } from "../../api";

function Home() {
  const [selectedMonth, setSelectedMonth] = useState(CURRENT_MONTH);
  const [meetups, setMeetups] = useState<Meetup[]>([]);
  const monthRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    homeApi
      .getHome()
      .then((res) => {
        if (cancelled) return;
        setMeetups(res.recommendedMeetups.map(mapApiMeetupToCard));
      })
      // 사용자에게는 노출하지 않고 개발자 확인용으로만 콘솔에 기록
      .catch((error) => {
        if (!cancelled) console.error("[Home] getHome 실패", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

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
            meetups={meetups}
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
