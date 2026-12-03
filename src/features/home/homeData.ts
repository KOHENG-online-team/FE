import i18n from "i18next";
import defaultProfileImg from "../../assets/imgs/common/default-profile.svg";
import { getIntlLocale } from "../../shared/lib/i18n";
import type { MonthlyFriend } from "./api";

/** 1~12월 */
export const months = Array.from({ length: 12 }, (_, i) => i + 1);
export const CURRENT_MONTH = new Date().getMonth() + 1;

/** 월 표기. short는 월 탭용("10월", "Oct"), long은 문장용("10월", "October") */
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

// 더미 데이터 - GET /friends/monthly API 연동 완료 후 실제 사용처 없음. 만약을 대비해 삭제 대신 주석 처리.
// export const monthlyAttendance: Record<string, MonthlyAttendance> = {
//   "5월": {
//     newFriends: 7,
//     reconnectedFriends: 8,
//     attendees: Array.from({ length: 4 }, () => ({
//       name: "Sofia Rossi",
//       avatar: profileImg,
//       nationalityCode: "IT",
//     })),
//   },
// };

// TODO: 프로필 사진 - API v1에는 프로필 사진이 없어 플레이스홀더로 대체
export function mapMonthlyFriendToAttendee(friend: MonthlyFriend): Attendee {
  return {
    name: friend.name ?? i18n.t("common.nameNotSet"),
    avatar: defaultProfileImg,
    nationalityCode: friend.nationalityCode,
  };
}
