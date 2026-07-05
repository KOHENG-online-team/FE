import { meetups, type Meetup } from "./homeData";
import MeetupCard from "../../components/home/MeetupCard";

interface MonthlyMeetupsProps {
  onSelectMeetup: (meetup: Meetup) => void;
}

function MonthlyMeetups({ onSelectMeetup }: MonthlyMeetupsProps) {
  return (
    <>
      <div className="text-[1.5rem] leading-8.5 font-bold text-[#18181a]">
        <p>
          <span className="text-[#8d96a3]">6월에 새로 만난 친구는 </span>
          <span>12명,</span>
        </p>
        <p>
          <span className="text-[#8d96a3]">다시 만난 친구는 </span>
          <span>4명</span>
          <span className="text-[#8d96a3]">이에요</span>
        </p>
      </div>

      <div className="flex flex-col gap-6 items-start w-full">
        {meetups.map((meetup) => (
          <MeetupCard
            key={meetup.week}
            {...meetup}
            onApply={() => onSelectMeetup(meetup)}
          />
        ))}
      </div>
    </>
  );
}

export default MonthlyMeetups;
