import defaultProfileImg from "../../assets/imgs/common/default-profile.svg";
import type { MonthlyFriend } from "../../shared/api/friends";

export const months = Array.from({ length: 12 }, (_, i) => `${i + 1}월`);
// export const CURRENT_MONTH = "6월"; // 하드코딩 - 실제 오늘 날짜 기준으로 계산하도록 교체
export const CURRENT_MONTH = `${new Date().getMonth() + 1}월`;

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
    name: friend.name ?? "이름 미설정",
    avatar: defaultProfileImg,
    nationalityCode: friend.nationalityCode,
  };
}
