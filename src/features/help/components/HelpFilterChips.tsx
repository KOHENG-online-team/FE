import { useTranslation } from "react-i18next";

export type HelpFilter = "all" | "myField" | "mine";

const FILTERS: HelpFilter[] = ["all", "myField", "mine"];

interface HelpFilterChipsProps {
  value: HelpFilter;
  onChange: (filter: HelpFilter) => void;
  className?: string;
}

function HelpFilterChips({ value, onChange, className = "" }: HelpFilterChipsProps) {
  const { t } = useTranslation();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {FILTERS.map((filter) => {
        const selected = filter === value;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(filter)}
            className={`px-2.5 py-2 rounded-xl text-label-1 font-bold leading-[1.2] ${selected ? "bg-gray-90 text-white" : "bg-gray-20 text-gray-50"}`}
          >
            {t(`help.filter.${filter}`)}
          </button>
        );
      })}
    </div>
  );
}

export default HelpFilterChips;
