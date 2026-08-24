import week1Img from "../../assets/imgs/home/week1.jpg";
// import week2Img from "../../assets/imgs/home/week2.png"; // 더미 meetups 배열 주석 처리하며 같이 보류
import profileImg from "../../assets/imgs/home/profile.png";
import countryImg from "../../assets/imgs/home/country.png";
import mapImg from "../../assets/imgs/home/map.png";
import type { Meetup as ApiMeetup } from "../../api/meetups";
import type { MonthlyFriend } from "../../api/friends";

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
    avatar: profileImg,
    nationalityCode: friend.nationalityCode,
  };
}

export const cardVignette =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 358 358' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%25' width='100%25' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-6.8222e-15 21.4 -21.4 -1.7498e-14 179 179)'><stop stop-color='rgba(0,0,0,0)' offset='0.65865'/><stop stop-color='rgba(0,0,0,0.4)' offset='1'/></radialGradient></defs></svg>\")";

export interface MeetupDetail {
  intro: string[];
  host: { name: string; avatar: string; flag: string; message: string };
  content: string[];
  price: string;
  location: string;
  mapImage: string;
}

export interface Meetup {
  id: string;
  week: number;
  image: string;
  tint: string;
  badge: { variant: "open" | "upcoming" | "closed"; label: string };
  title: string;
  button: { label: string; variant: "primary" | "secondary" };
  detail?: MeetupDetail;
}

// 더미 데이터 - API 연동 완료 후 실제 사용처 없음. 만약을 대비해 삭제 대신 주석 처리.
// export const meetups: Meetup[] = [
//   {
//     id: "2026-06-1",
//     week: 1,
//     image: week1Img,
//     tint: "rgba(63, 43, 154, 0) 50%, rgb(63, 43, 154) 87.849%",
//     badge: { variant: "open", label: "모집중" },
//     title: "K-POP 노래방 파티",
//     button: { label: "참가 신청하기", variant: "primary" },
//     detail: {
//       intro: [
//         "🎤 K-POP을 함께 부르며 새로운 친구를 만나는 즐거운",
//         "노래방 파티입니다!",
//       ],
//       host: {
//         name: "Sofia Rossi",
//         avatar: profileImg,
//         flag: countryImg,
//         message: "안녕하세요!",
//       },
//       content: [
//         "🎤 K-POP을 함께 부르며 새로운 친구를 만나는 즐거운",
//         "노래방 파티입니다!",
//       ],
//       price: "가격 :15,000원",
//       location: "전북대학교 전주캠퍼스",
//       mapImage: mapImg,
//     },
//   },
//   {
//     id: "2026-06-2",
//     week: 2,
//     image: week2Img,
//     tint: "rgba(68, 68, 68, 0) 50%, rgb(29, 47, 36) 86.732%",
//     badge: { variant: "upcoming", label: "모집예정" },
//     title: "보드게임 & 스낵",
//     button: { label: "오픈 알림 받기", variant: "secondary" },
//   },
// ];

/** 매달 1주차, 2주차 개념 - 시작일이 그 달의 며칠인지로 계산 */
function getWeekOfMonth(startsAt: string): number {
  return Math.ceil(new Date(startsAt).getDate() / 7);
}

// 모임 시작 시각이 지났는지. canApply는 정원 마감 등 다른 이유로도 false가 되므로
// "모집완료" 판단은 시작 시각 기준으로 따로 확인해야 함
function isPastMeetup(startsAt: string): boolean {
  return new Date(startsAt).getTime() < Date.now();
}

function getBadge(canApply: boolean, isPast: boolean): Meetup["badge"] {
  if (isPast) return { variant: "closed", label: "모집완료" };
  // 정원 마감 상태는 없어서 신청 가능 여부만으로 모집중/모집예정 구분
  return canApply
    ? { variant: "open", label: "모집중" }
    : { variant: "upcoming", label: "모집예정" };
}

function getButton(canApply: boolean, isPast: boolean): Meetup["button"] {
  if (isPast) return { label: "모집완료", variant: "secondary" };
  return canApply
    ? { label: "참가 신청하기", variant: "primary" }
    : { label: "오픈 알림 받기", variant: "secondary" };
}

// TODO: 디자이너가 사진 기준으로 팔레트를 매핑해준 부분이라 확정 로직 아님. 순환 임시 처리, 디자이너 확인 후 교체
const TINT_PALETTE = [
  "rgba(63, 43, 154, 0) 50%, rgb(63, 43, 154) 87.849%",
  "rgba(68, 68, 68, 0) 50%, rgb(29, 47, 36) 86.732%",
];

function getTint(index: number): string {
  return TINT_PALETTE[index % TINT_PALETTE.length];
}

function formatPrice(priceAmount: number, currency: string): string {
  const amount = priceAmount.toLocaleString();
  return currency === "KRW" ? `가격 : ${amount}원` : `가격 : ${amount} ${currency}`;
}

/** 홈/모임 상세 API 응답을 화면용 Meetup 카드 데이터로 변환 */
export function mapApiMeetupToCard(meetup: ApiMeetup, index: number): Meetup {
  const bodyLines = meetup.description ? meetup.description.split("\n") : [];
  const isPast = isPastMeetup(meetup.startsAt);

  return {
    id: meetup.id,
    week: getWeekOfMonth(meetup.startsAt),
    // TODO: 기본 이미지 - API imageUrl 없을 때 임시 플레이스홀더
    image: meetup.imageUrl || week1Img,
    tint: getTint(index),
    badge: getBadge(meetup.canApply, isPast),
    title: meetup.title,
    button: getButton(meetup.canApply, isPast),
    detail: {
      intro: bodyLines,
      host: {
        name: meetup.hostName,
        // TODO: 호스트 아바타/국기 이미지 - API에 없어서 플레이스홀더로 대체
        avatar: profileImg,
        flag: countryImg,
        message: meetup.hostDescription ?? "",
      },
      content: bodyLines,
      price: formatPrice(meetup.priceAmount, meetup.currency),
      location: meetup.locationName,
      // TODO: 지도 이미지 - API에 없어서 플레이스홀더로 대체, 추후 실제 지도 연동 필요
      mapImage: mapImg,
    },
  };
}
