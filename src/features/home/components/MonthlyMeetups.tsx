import { Trans } from "react-i18next";
import type { Meetup } from "../../meetup";
import { formatMonth } from "../homeData";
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
        <div className="text-title-3 font-bold text-gray-100">
          <p>
            <Trans
              i18nKey="home.newFriends"
              values={{ month: formatMonth(month, "long"), count: newFriendCount }}
              components={{ gray: <span className="text-gray-60" /> }}
            />
          </p>
          <p>
            <Trans
              i18nKey="home.reunitedFriends"
              values={{ count: reunitedFriendCount }}
              components={{ gray: <span className="text-gray-60" /> }}
            />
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
