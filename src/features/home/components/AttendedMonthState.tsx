import type { Attendee } from "../homeData";
import FriendSummary from "./FriendSummary";
import CountryFlag from "../../../shared/components/CountryFlag";
import ProfileImage from "../../../shared/components/ProfileImage";

interface AttendedMonthStateProps {
  month: number;
  newFriends: number;
  reconnectedFriends: number;
  attendees: Attendee[];
}

function AttendedMonthState({
  month,
  newFriends,
  reconnectedFriends,
  attendees,
}: AttendedMonthStateProps) {
  return (
    <>
      <FriendSummary
        month={month}
        newFriends={newFriends}
        reunitedFriends={reconnectedFriends}
      />

      <div className="flex flex-col gap-3 items-start w-full">
        {attendees.map((attendee, i) => (
          <div key={i} className="flex gap-2.75 items-center w-full">
            <div className="relative shrink-0 size-13">
              <ProfileImage
                src={attendee.avatar}
                className="absolute inset-0 size-full"
              />
              <CountryFlag
                nationalityCode={attendee.nationalityCode}
                size={24}
                className="absolute left-9.25 top-7"
              />
            </div>
            <p className="text-label-1 font-medium text-gray-80">
              {attendee.name}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default AttendedMonthState;
