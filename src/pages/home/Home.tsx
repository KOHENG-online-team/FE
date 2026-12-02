import { useEffect, useRef, useState } from "react";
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
import {
  mapApiMeetupToCard,
  useAppliedMeetups,
  type Meetup,
} from "../../features/meetup";
import { friendsApi, meetupsApi } from "../../shared/api";
import type { GetMonthlyFriendsResponse } from "../../shared/api/friends";
import { ROUTES } from "../../shared/lib/routes";

const CURRENT_MONTH_NUM = new Date().getMonth() + 1;

function Home() {
  const [selectedMonth, setSelectedMonth] = useState(CURRENT_MONTH);
  const [monthlyFriends, setMonthlyFriends] =
    useState<GetMonthlyFriendsResponse | null>(null);
  // 마지막으로 조회한 달의 모임 목록. 달을 바꾸면 새 결과가 올 때까지 이전 달 목록은 무시
  const [loadedMeetups, setLoadedMeetups] = useState<{
    month: number;
    items: Meetup[];
  } | null>(null);
  const monthRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const navigate = useNavigate();
  const { refresh: refreshApplications } = useAppliedMeetups();

  // 홈 진입 시 신청 상태 다시 조회 (카드 버튼의 입금 확인 대기중 → 참가 확정 반영)
  useEffect(() => {
    refreshApplications();
  }, [refreshApplications]);

  const selectedMonthNum = parseInt(selectedMonth, 10);
  const isFutureMonth = selectedMonthNum > CURRENT_MONTH_NUM;
  // 선택한 달(이번 달 이후)의 모임 목록. null이면 아직 조회 전
  const monthMeetups =
    loadedMeetups?.month === selectedMonthNum ? loadedMeetups.items : null;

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

  useEffect(() => {
    // 지난 달은 모임 목록 대신 요약만 보여줘서 조회하지 않음
    if (selectedMonthNum < CURRENT_MONTH_NUM) return;

    let cancelled = false;
    const year = new Date().getFullYear();
    const from = new Date(year, selectedMonthNum - 1, 1).toISOString();
    const to = new Date(year, selectedMonthNum, 0, 23, 59, 59).toISOString();

    meetupsApi
      // 한 달 모임이 100개(API 최대 limit)를 넘을 일은 없다고 보고 페이지네이션 생략
      .getMeetups({ from, to, limit: 100 })
      .then((res) => {
        if (!cancelled) {
          setLoadedMeetups({
            month: selectedMonthNum,
            items: res.items.map(mapApiMeetupToCard),
          });
        }
      })
      // 사용자에게는 노출하지 않고 개발자 확인용으로만 콘솔에 기록
      .catch((error) => {
        if (!cancelled) console.error("[Home] getMeetups 실패", error);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedMonthNum]);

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
