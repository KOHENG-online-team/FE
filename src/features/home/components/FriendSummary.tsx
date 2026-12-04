import { Trans } from "react-i18next";
import { formatMonth } from "../homeData";

interface FriendSummaryProps {
  month: number;
  newFriends: number;
  reunitedFriends: number;
}

function FriendSummary({ month, newFriends, reunitedFriends }: FriendSummaryProps) {
  return (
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
          values={{ count: reunitedFriends }}
          components={{ gray: <span className="text-gray-60" /> }}
        />
      </p>
    </div>
  );
}

export default FriendSummary;
