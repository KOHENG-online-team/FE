// import { meetups } from "./homeData"; // 더미 데이터 - 이제 Home에서 API로 불러온 목록을 props로 받음
import type { Meetup } from "./homeData";
import MeetupCard from "../../components/home/MeetupCard";

interface MonthlyMeetupsProps {
  meetups: Meetup[];
  onSelectMeetup: (meetup: Meetup) => void;
}

function MonthlyMeetups({ meetups, onSelectMeetup }: MonthlyMeetupsProps) {
  return (
    <>
      <div className="text-[1.5rem] leading-8.5 font-bold text-gray-100">
        <p>
          <span className="text-gray-60">6월에 새로 만난 친구는 </span>
          <span>12명,</span>
        </p>
        <p>
          <span className="text-gray-60">다시 만난 친구는 </span>
          <span>4명</span>
          <span className="text-gray-60">이에요</span>
        </p>
      </div>

      <div className="flex flex-col gap-6 items-start w-full">
        {meetups.map((meetup) => (
          <MeetupCard
            key={meetup.id}
            {...meetup}
            onApply={() => onSelectMeetup(meetup)}
          />
        ))}
      </div>
    </>
  );
}

export default MonthlyMeetups;
