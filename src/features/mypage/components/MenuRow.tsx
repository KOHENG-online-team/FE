import type { ReactNode } from "react";
import Icon from "../../../shared/components/Icon";

interface MenuRowProps {
  label: string;
  value?: ReactNode;
  onClick?: () => void;
}

function MenuRow({ label, value, onClick }: MenuRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-13 items-center gap-1 w-full px-4 text-left"
    >
      <span className="flex-1 min-w-0 truncate text-body text-gray-100">{label}</span>
      {value && <span className="shrink-0 text-label-1 text-gray-60">{value}</span>}
      <Icon name="chevronRight" size="XS" className="text-gray-50" />
    </button>
  );
}

export default MenuRow;
