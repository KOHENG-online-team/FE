import { useState } from "react";
import { useTranslation } from "react-i18next";
import SubGnb from "../../../shared/components/SubGnb";
import CheckButton from "../../../shared/components/CheckButton";
import type { HelpCategory } from "../categories";
import HelpCategoryList from "./HelpCategoryList";

interface HelpCategorySelectProps {
  initial: HelpCategory | null;
  onConfirm: (category: HelpCategory) => void;
  onClose: () => void;
}

// 다른 화면으로 이동하면 작성 중인 글이 사라지므로 글쓰기 화면 위에 덮어서 띄움
function HelpCategorySelect({ initial, onConfirm, onClose }: HelpCategorySelectProps) {
  const { t } = useTranslation();
  // TODO: 여러 분야 선택이 정해지면 배열로 변경 (지금 API는 분야 하나만 받음)
  const [selected, setSelected] = useState<HelpCategory | null>(initial);

  return (
    <div className="absolute inset-0 z-20 bg-gray-10">
      <SubGnb
        title={t("help.selectCategory")}
        onBack={onClose}
        right={
          <CheckButton
            label={t("common.confirm")}
            onClick={() => selected && onConfirm(selected)}
            disabled={!selected}
            className="relative"
          />
        }
      />
      <div className="absolute inset-x-4 top-33 bottom-0 overflow-y-auto scrollbar-hide">
        <HelpCategoryList selected={selected ? [selected] : []} onSelect={setSelected} />
      </div>
    </div>
  );
}

export default HelpCategorySelect;
