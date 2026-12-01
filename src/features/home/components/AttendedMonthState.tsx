import type { Attendee } from "../homeData";
import CountryFlag from "../../../shared/components/CountryFlag";

interface AttendedMonthStateProps {
  month: string;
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
      <div className="text-title-md leading-8.5 font-bold text-gray-100">
        <p>
          <span className="text-gray-60">{month}에 새로 만난 친구는 </span>
          <span>{newFriends}명,</span>
        </p>
        <p>
          <span className="text-gray-60">다시 만난 친구는 </span>
          <span>{reconnectedFriends}명</span>
          <span className="text-gray-60">이에요</span>
        </p>
      </div>

      <div className="flex flex-col gap-3 items-start w-full">
        {attendees.map((attendee, i) => (
          <div key={i} className="flex gap-2.75 items-center w-full">
            <div className="relative shrink-0 size-13">
              <img
                src={attendee.avatar}
                alt=""
                className="absolute inset-0 size-full rounded-full object-cover"
              />
              <CountryFlag
                nationalityCode={attendee.nationalityCode}
                size={24}
                className="absolute left-9.25 top-7"
              />
            </div>
            <p className="text-[0.9375rem] leading-5 font-medium text-gray-80">
              {attendee.name}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default AttendedMonthState;
