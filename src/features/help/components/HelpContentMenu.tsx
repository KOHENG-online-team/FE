import { useTranslation } from "react-i18next";
import ActionSheet from "../../../shared/components/ActionSheet";

interface HelpContentMenuProps {
  isMine: boolean;
  onClose: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onReport: () => void;
}

// 도움 요청·답변 공통 메뉴. 내 글이면 삭제·수정, 남의 글이면 신고
function HelpContentMenu({ isMine, onClose, onDelete, onEdit, onReport }: HelpContentMenuProps) {
  const { t } = useTranslation();
  const cancelButton = { label: t("common.cancel"), onClick: onClose };

  return (
    <>
      <button
        type="button"
        aria-label={t("common.close")}
        onClick={onClose}
        className="absolute inset-0"
      />
      <ActionSheet
        instant
        buttons={
          isMine
            ? [
                { label: t("help.delete"), variant: "destructive", onClick: onDelete },
                { label: t("help.edit"), onClick: onEdit },
                cancelButton,
              ]
            : [{ label: t("help.report"), variant: "destructive", onClick: onReport }, cancelButton]
        }
      />
    </>
  );
}

export default HelpContentMenu;
