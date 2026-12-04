import type { Meetup } from "../../meetup";
import FriendSummary from "./FriendSummary";
import MeetupCard from "./MeetupCard";

interface MonthlyMeetupsProps {
  month: number;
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
        <FriendSummary
          month={month}
          newFriends={newFriendCount}
          reunitedFriends={reunitedFriendCount}
        />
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
