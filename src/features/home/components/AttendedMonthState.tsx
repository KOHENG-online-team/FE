import { Trans } from "react-i18next";
import { formatMonth, type Attendee } from "../homeData";
import CountryFlag from "../../../shared/components/CountryFlag";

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
      <div className="text-title-3 font-bold text-gray-100">
        <p>
          <Trans
            i18nKey="home.newFriends"
            values={{ month: formatMonth(month, "long"), count: newFriends }}
            components={{ gray: <span className="text-gray-60" /> }}
          />
        </p>
        <p>
          <Trans
            i18nKey="home.reunitedFriends"
            values={{ count: reconnectedFriends }}
            components={{ gray: <span className="text-gray-60" /> }}
          />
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
