import { useTranslation } from "react-i18next";
import Icon from "../../../shared/components/Icon";
import { HELP_CATEGORIES, type HelpCategory } from "../categories";

interface HelpCategoryListProps {
  selected: HelpCategory[];
  onSelect: (category: HelpCategory) => void;
}

function HelpCategoryList({ selected, onSelect }: HelpCategoryListProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col py-0.5 bg-white rounded-[1.375rem] overflow-hidden">
      {HELP_CATEGORIES.map((category, i) => {
        const isSelected = selected.includes(category);
        return (
          <div key={category}>
            {i > 0 && <div className="h-px mx-4 bg-gray-30" />}
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(category)}
              className="flex h-13 items-center gap-2 w-full px-4 text-left"
            >
              <span className="flex-1 min-w-0 truncate text-body text-gray-100">
                {t(`helpCategory.${category}`)}
              </span>
              {isSelected && <Icon name="check" size="M" className="text-[#0091ff]" />}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default HelpCategoryList;
