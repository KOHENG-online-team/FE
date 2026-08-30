import type { Meetup } from "./homeData";
import MeetupCard from "../../components/home/MeetupCard";

interface MonthlyMeetupsProps {
  month: string;
  meetups: Meetup[];
  newFriendCount?: number;
  reunitedFriendCount?: number;
  onSelectMeetup: (meetup: Meetup) => void;
}

function MonthlyMeetups({
  month,
  meetups,
  newFriendCount,
  reunitedFriendCount,
  onSelectMeetup,
}: MonthlyMeetupsProps) {
  return (
    <>
      {newFriendCount !== undefined && reunitedFriendCount !== undefined && (
        <div className="text-[1.5rem] leading-8.5 font-bold text-gray-100">
          <p>
            <span className="text-gray-60">{month}에 새로 만난 친구는 </span>
            <span>{newFriendCount}명,</span>
          </p>
          <p>
            <span className="text-gray-60">다시 만난 친구는 </span>
            <span>{reunitedFriendCount}명</span>
            <span className="text-gray-60">이에요</span>
          </p>
        </div>
      )}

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
