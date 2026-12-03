import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import myProfileIcon from "../../assets/imgs/home/myprofile.svg";
import { ROUTES } from "../lib/routes";

interface SocialTabsProps {
  active: "social" | "community";
  onOpenMyPage?: () => void;
}

function SocialTabs({ active, onOpenMyPage }: SocialTabsProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-4.25 text-title-2 font-bold whitespace-nowrap">
        <button
          type="button"
          onClick={() => navigate(ROUTES.home)}
          className={active === "social" ? "text-gray-100" : "text-gray-60 opacity-60"}
        >
          {t("nav.socialing")}
        </button>
        <button
          type="button"
          onClick={() => navigate(ROUTES.community)}
          className={active === "community" ? "text-gray-100" : "text-gray-60 opacity-60"}
        >
          {t("nav.community")}
        </button>
      </div>
      <button
        type="button"
        onClick={onOpenMyPage}
        className="flex items-center justify-center size-10 shrink-0"
      >
        <img src={myProfileIcon} alt={t("nav.myPage")} className="size-6" />
      </button>
    </div>
  );
}

export default SocialTabs;
