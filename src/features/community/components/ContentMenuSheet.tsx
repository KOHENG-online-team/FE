import { useTranslation } from "react-i18next";
import ActionSheet from "../../../shared/components/ActionSheet";

interface ContentMenuSheetProps {
  isOwner: boolean;
  onClose: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onReport: () => void;
  onBlock: () => void;
}

// 게시글·댓글 공통 메뉴. 내 글이면 삭제·수정, 남의 글이면 신고·차단
function ContentMenuSheet({
  isOwner,
  onClose,
  onDelete,
  onEdit,
  onReport,
  onBlock,
}: ContentMenuSheetProps) {
  const { t } = useTranslation();
  const cancelButton = {
    label: t("common.cancel"),
    variant: "default" as const,
    onClick: onClose,
  };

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
          isOwner
            ? [
                { label: t("community.delete"), variant: "destructive", onClick: onDelete },
                { label: t("community.editMenu"), variant: "default", onClick: onEdit },
                cancelButton,
              ]
            : [
                { label: t("community.report"), variant: "destructive", onClick: onReport },
                { label: t("community.block"), variant: "destructive", onClick: onBlock },
                cancelButton,
              ]
        }
      />
    </>
  );
}

export default ContentMenuSheet;
