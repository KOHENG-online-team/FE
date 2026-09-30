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
import { useAppliedMeetups } from "./AppliedMeetupsContext";
import { homeApi, friendsApi, meetupsApi } from "../../api";
import type { GetMonthlyFriendsResponse } from "../../api/friends";

const CURRENT_MONTH_NUM = new Date().getMonth() + 1;

function Home() {
  const [selectedMonth, setSelectedMonth] = useState(CURRENT_MONTH);
  const [meetups, setMeetups] = useState<Meetup[]>([]);
  const [monthlyFriends, setMonthlyFriends] =
    useState<GetMonthlyFriendsResponse | null>(null);
  // 현재 달보다 미래인 달 탭에서 보여줄 모임 목록. null이면 아직 조회 전
  const [futureMonthMeetups, setFutureMonthMeetups] = useState<
    Meetup[] | null
  >(null);
  const monthRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const navigate = useNavigate();
  const { refresh: refreshApplications } = useAppliedMeetups();

  // 홈 진입 시 신청 상태 다시 조회 (카드 버튼의 입금 확인 대기중 → 참가 확정 반영)
  useEffect(() => {
    refreshApplications();
  }, [refreshApplications]);

  const selectedMonthNum = parseInt(selectedMonth, 10);
  const isFutureMonth = selectedMonthNum > CURRENT_MONTH_NUM;

  useEffect(() => {
    let cancelled = false;

    homeApi
      .getHome()
      .then((res) => {
        if (cancelled) return;
        // recommendedMeetups는 "이번 달 것만"이 아니라 그냥 추천 목록이라
        // 다른 달 모임이 섞여 있을 수 있어 이번 달 것만 걸러냄
        const now = new Date();
        const thisMonth = res.recommendedMeetups.filter((meetup) => {
          const startsAt = new Date(meetup.startsAt);
          return (
            startsAt.getFullYear() === now.getFullYear() &&
            startsAt.getMonth() + 1 === CURRENT_MONTH_NUM
          );
        });
        setMeetups(thisMonth.map(mapApiMeetupToCard));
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

  useEffect(() => {
    if (!isFutureMonth) {
      setFutureMonthMeetups(null);
      return;
    }

    let cancelled = false;
    const year = new Date().getFullYear();
    const from = new Date(year, selectedMonthNum - 1, 1).toISOString();
    const to = new Date(
      year,
      selectedMonthNum,
      0,
      23,
      59,
      59,
    ).toISOString();

    meetupsApi
      .getMeetups({ from, to })
      .then((res) => {
        if (!cancelled) {
          setFutureMonthMeetups(res.items.map(mapApiMeetupToCard));
        }
      })
      // 사용자에게는 노출하지 않고 개발자 확인용으로만 콘솔에 기록
      .catch((error) => {
        if (!cancelled) console.error("[Home] getMeetups 실패", error);
      });

    return () => {
      cancelled = true;
    };
  }, [isFutureMonth, selectedMonthNum]);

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
        onOpenMyPage={() => navigate("/mypage")}
      />

      {/* 컨텐츠: 이번 달 요약/카드 또는 빈 상태 */}
      <div
        className="absolute inset-x-4 top-47.5 bottom-0 pt-5 pb-8 flex flex-col gap-9 items-start overflow-y-auto overflow-x-clip scrollbar-hide"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
          maskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
        }}
      >
        {selectedMonth === CURRENT_MONTH ? (
          <MonthlyMeetups
            month={selectedMonth}
            meetups={meetups}
            newFriendCount={monthlyFriends?.newFriendCount}
            reunitedFriendCount={monthlyFriends?.reunitedFriendCount}
            onSelectMeetup={(meetup) => navigate(`/home/meetup/${meetup.id}`)}
          />
        ) : isFutureMonth ? (
          futureMonthMeetups === null ? null : futureMonthMeetups.length >
            0 ? (
            <MonthlyMeetups
              month={selectedMonth}
              meetups={futureMonthMeetups}
              newFriendCount={monthlyFriends?.newFriendCount}
              reunitedFriendCount={monthlyFriends?.reunitedFriendCount}
              onSelectMeetup={(meetup) =>
                navigate(`/home/meetup/${meetup.id}`)
              }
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
