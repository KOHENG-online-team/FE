import i18n from "i18next";
import { DEFAULT_PROFILE_IMAGE } from "../../shared/lib/defaultProfileImage";
import { getIntlLocale } from "../../shared/lib/i18n";
import type { MonthlyFriend } from "./api";

export const months = Array.from({ length: 12 }, (_, i) => i + 1);
export const CURRENT_MONTH = new Date().getMonth() + 1;

// short는 월 탭용, long은 문장용
export function formatMonth(month: number, style: "short" | "long"): string {
  const locale = getIntlLocale();
  // 중국어 long은 "十月"이라 탭("10月")과 표기가 달라져서 short로 통일
  const monthStyle = locale.startsWith("zh") ? "short" : style;
  return new Intl.DateTimeFormat(locale, { month: monthStyle }).format(
    new Date(2000, month - 1, 1),
  );
}

export interface Attendee {
  name: string;
  avatar: string;
  nationalityCode: string | null;
}

export interface MonthlyAttendance {
  newFriends: number;
  reconnectedFriends: number;
  attendees: Attendee[];
}


// TODO: API v1에 프로필 사진이 없어 기본 이미지로 대체 중
export function mapMonthlyFriendToAttendee(friend: MonthlyFriend): Attendee {
  return {
    name: friend.name ?? i18n.t("common.nameNotSet"),
    avatar: DEFAULT_PROFILE_IMAGE,
    nationalityCode: friend.nationalityCode,
  };
}
