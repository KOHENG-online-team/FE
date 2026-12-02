import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeBackground from "../../shared/components/HomeBackground";
import HomeHeader from "../../features/home/components/HomeHeader";
import MonthlyMeetups from "../../features/home/components/MonthlyMeetups";
import EmptyMonthState from "../../features/home/components/EmptyMonthState";
import AttendedMonthState from "../../features/home/components/AttendedMonthState";
import {
  CURRENT_MONTH,
  mapMonthlyFriendToAttendee,
} from "../../features/home/homeData";
import { useMonthlyFriends } from "../../features/home/hooks/useMonthlyFriends";
import { useMeetups } from "../../features/meetup";
import { ROUTES } from "../../shared/lib/routes";

const CURRENT_MONTH_NUM = new Date().getMonth() + 1;

function getMonthQuery(year: number, month: number) {
  return {
    from: new Date(year, month - 1, 1).toISOString(),
    to: new Date(year, month, 0, 23, 59, 59).toISOString(),
    // 한 달 모임이 100개(API 최대 limit)를 넘을 일은 없다고 보고 페이지네이션 생략
    limit: 100,
  };
}

function Home() {
  const [selectedMonth, setSelectedMonth] = useState(CURRENT_MONTH);
  const monthRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const navigate = useNavigate();

  const selectedMonthNum = parseInt(selectedMonth, 10);
  const isFutureMonth = selectedMonthNum > CURRENT_MONTH_NUM;
  // 화면에 연도 선택 UI가 없어 항상 현재 연도 기준으로 조회
  const year = new Date().getFullYear();
  const { data: monthlyFriends = null } = useMonthlyFriends(
    year,
    selectedMonthNum,
  );
  // 선택한 달(이번 달 이후)의 모임 목록. null이면 아직 조회 전
  const { data: monthMeetups = null } = useMeetups(
    getMonthQuery(year, selectedMonthNum),
    // 지난 달은 모임 목록 대신 요약만 보여줘서 조회하지 않음
    { enabled: selectedMonthNum >= CURRENT_MONTH_NUM },
  );

  const monthSummary = !monthlyFriends ? null : monthlyFriends.newFriendCount >
      0 || monthlyFriends.reunitedFriendCount > 0 ? (
    <AttendedMonthState
      month={selectedMonth}
      newFriends={monthlyFriends.newFriendCount}
      reconnectedFriends={monthlyFriends.reunitedFriendCount}
      attendees={[
        ...monthlyFriends.newFriends,
        ...monthlyFriends.reunitedFriends,
      ].map(mapMonthlyFriendToAttendee)}
    />
  ) : (
    <EmptyMonthState
      month={selectedMonth}
      onJoinCurrentMonth={() => setSelectedMonth(CURRENT_MONTH)}
    />
  );

  return (
    <div className="relative isolate w-full h-full bg-white overflow-hidden">
      <HomeBackground />
      <HomeHeader
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonth}
        monthRefs={monthRefs}
        onOpenMyPage={() => navigate(ROUTES.mypage)}
      />

      {/* 컨텐츠: 이번 달 요약/카드 또는 빈 상태 */}
      <div
        className="absolute inset-x-4 top-47.5 bottom-0 pt-5 pb-8 flex flex-col gap-9 items-start overflow-y-auto overflow-x-clip scrollbar-hide"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
          maskImage: "linear-gradient(to bottom, transparent 0, black 1.25rem)",
        }}
      >
        {selectedMonth === CURRENT_MONTH ? (
          <MonthlyMeetups
            month={selectedMonth}
            meetups={monthMeetups ?? []}
            newFriendCount={monthlyFriends?.newFriendCount}
            reunitedFriendCount={monthlyFriends?.reunitedFriendCount}
            onSelectMeetup={(meetup) => navigate(ROUTES.meetupDetail(meetup.id))}
          />
        ) : isFutureMonth ? (
          monthMeetups === null ? null : monthMeetups.length > 0 ? (
            <MonthlyMeetups
              month={selectedMonth}
              meetups={monthMeetups}
              newFriendCount={monthlyFriends?.newFriendCount}
              reunitedFriendCount={monthlyFriends?.reunitedFriendCount}
              onSelectMeetup={(meetup) => navigate(ROUTES.meetupDetail(meetup.id))}
            />
          ) : (
            monthSummary
          )
        ) : (
          monthSummary
        )}
      </div>
    </div>
  );
}

export default Home;
