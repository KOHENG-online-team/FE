import { useNavigate } from "react-router-dom";
import myProfileIcon from "../../assets/imgs/home/myprofile.svg";

interface SocialTabsProps {
  active: "social" | "community";
  onOpenMyPage?: () => void;
}

function SocialTabs({ active, onOpenMyPage }: SocialTabsProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-4.25 text-[1.875rem] font-bold whitespace-nowrap">
        <button
          type="button"
          onClick={() => navigate("/home")}
          className={active === "social" ? "text-gray-100" : "text-gray-60 opacity-60"}
        >
          소셜링
        </button>
        <button
          type="button"
          onClick={() => navigate("/home/community")}
          className={active === "community" ? "text-gray-100" : "text-gray-60 opacity-60"}
        >
          커뮤니티
        </button>
      </div>
      <button
        type="button"
        onClick={onOpenMyPage}
        className="flex items-center justify-center size-10 shrink-0"
      >
        <img src={myProfileIcon} alt="마이페이지" className="size-6" />
      </button>
    </div>
  );
}

export default SocialTabs;
