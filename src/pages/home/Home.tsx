import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeBackground from "../../components/home/HomeBackground";
import HomeHeader from "../../components/home/HomeHeader";
import MonthlyMeetups from "./MonthlyMeetups";
import EmptyMonthState from "./EmptyMonthState";
import AttendedMonthState from "./AttendedMonthState";
import {
  CURRENT_MONTH,
  mapApiMeetupToCard,
  mapMonthlyFriendToAttendee,
  type Meetup,
} from "./homeData";
import { homeApi, friendsApi } from "../../api";
import type { GetMonthlyFriendsResponse } from "../../api/friends";

function Home() {
  const [selectedMonth, setSelectedMonth] = useState(CURRENT_MONTH);
  const [meetups, setMeetups] = useState<Meetup[]>([]);
  const [monthlyFriends, setMonthlyFriends] =
    useState<GetMonthlyFriendsResponse | null>(null);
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

  useEffect(() => {
    let cancelled = false;
    setMonthlyFriends(null);

    // 화면에 연도 선택 UI가 없어 항상 현재 연도 기준으로 조회
    friendsApi
      .getMonthlyFriends(new Date().getFullYear(), parseInt(selectedMonth, 10))
      .then((res) => {
        if (!cancelled) setMonthlyFriends(res);
      })
      // 사용자에게는 노출하지 않고 개발자 확인용으로만 콘솔에 기록
      .catch((error) => {
        if (!cancelled) console.error("[Home] getMonthlyFriends 실패", error);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedMonth]);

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
            newFriendCount={monthlyFriends?.newFriendCount}
            reunitedFriendCount={monthlyFriends?.reunitedFriendCount}
            onSelectMeetup={(meetup) => navigate(`/home/meetup/${meetup.id}`)}
          />
        ) : !monthlyFriends ? null : monthlyFriends.newFriendCount > 0 ||
          monthlyFriends.reunitedFriendCount > 0 ? (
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
        )}
      </div>
    </div>
  );
}

export default Home;
