import { useTranslation } from "react-i18next";
import type { BlockedUser } from "../../../shared/api";
import { DEFAULT_PROFILE_IMAGE } from "../../../shared/lib/defaultProfileImage";

interface BlockedUserRowProps {
  user: BlockedUser["user"];
  onUnblock: () => void;
  disabled?: boolean;
}

// TODO: 응답에 국가 코드가 오면 Figma처럼 프로필에 국기 추가
function BlockedUserRow({ user, onUnblock, disabled }: BlockedUserRowProps) {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <img
          src={user.profileImageUrl ?? DEFAULT_PROFILE_IMAGE}
          alt=""
          className="size-13 shrink-0 rounded-full object-cover"
        />
        <p className="min-w-0 truncate text-body font-medium text-gray-80">
          {user.name || t("common.nameNotSet")}
        </p>
      </div>
      <button
        type="button"
        onClick={onUnblock}
        disabled={disabled}
        className="shrink-0 -my-2 py-2 text-body font-medium text-gray-80 disabled:opacity-40"
      >
        {t("mypage.unblock")}
      </button>
    </div>
  );
}

export default BlockedUserRow;
