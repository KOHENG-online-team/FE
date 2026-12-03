import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import chevronLeft from "../../assets/imgs/home/chevron-left.svg";

interface BackButtonProps {
  onClick?: () => void;
  className?: string;
}

function BackButton({ onClick, className = "" }: BackButtonProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={onClick ?? (() => navigate(-1))}
      className={`flex items-center justify-center size-12 rounded-full overflow-hidden ${className}`}
      style={{ boxShadow: "0px 8px 20px rgba(0,0,0,0.12)" }}
    >
      <div className="absolute inset-0 bg-white/65" />
      <div className="absolute inset-0 bg-[#dddddd] mix-blend-color-burn" />
      <div className="absolute inset-0 bg-[#f7f7f7] mix-blend-darken" />
      <img src={chevronLeft} alt={t("common.back")} className="relative size-8" />
    </button>
  );
}

export default BackButton;
