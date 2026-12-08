import type { TFunction } from "i18next";

// 도움 API의 category enum과 같은 값
export const HELP_CATEGORIES = ["VISA", "LIFE", "SCHOOL", "WORK", "ETC"] as const;
export type HelpCategory = (typeof HELP_CATEGORIES)[number];

export function formatHelpCategories(categories: HelpCategory[], t: TFunction) {
  if (categories.length === 0) return t("mypage.fieldNotSet");
  const first = t(`helpCategory.${categories[0]}`);
  if (categories.length === 1) return first;
  return t("mypage.fieldSummary", { first, count: categories.length - 1 });
}
