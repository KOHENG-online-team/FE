import week1Img from "../../assets/imgs/home/week1.jpg";
// import week2Img from "../../assets/imgs/home/week2.png"; // 더미 meetups 배열 주석 처리하며 같이 보류
import defaultProfileImg from "../../assets/imgs/common/default-profile.svg";
import konnectLogoImg from "../../assets/imgs/detail/konnect-logo.png";
// 지도 이미지는 실제 지도 연동 전까지 보류 - 주소 글 + 외부 지도 링크로 대체
// import mapImg from "../../assets/imgs/home/map.png";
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
    avatar: defaultProfileImg,
    nationalityCode: friend.nationalityCode,
  };
}

export const cardVignette =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 358 358' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%25' width='100%25' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-6.8222e-15 21.4 -21.4 -1.7498e-14 179 179)'><stop stop-color='rgba(0,0,0,0)' offset='0.65865'/><stop stop-color='rgba(0,0,0,0.4)' offset='1'/></radialGradient></defs></svg>\")";

export interface MeetupDetail {
  /** 첫 줄에 모임 일시 + 모임 소개(어드민 "모임 소개") */
  intro: string[];
  /** nationalityCode: 국기 표시용 ISO 국가 코드 */
  host: { name: string; avatar: string; nationalityCode: string };
  /** 모임 컨텐츠(어드민 "모임 컨텐츠" = API hostDescription). 비어 있으면 카드 숨김 */
  content: string[];
  price: string;
  /** 입금 계좌 한 줄 표기. 은행/계좌번호/예금주가 모두 비어 있으면 null */
  bankAccount: string | null;
  location: {
    name: string;
    /** 상세 주소. 비어 있으면 null */
    address: string | null;
    /** 찾아오는 길 안내 (줄 단위). 비어 있으면 빈 배열 */
    guide: string[];
    googleMapUrl: string;
    naverMapUrl: string;
  };
  // mapImage: string;
  /** "친구에게 공유" 시 클립보드에 복사할 모임 정보 */
  shareText: string;
}

export interface Meetup {
  id: string;
  week: number;
  image: string;
  tint: string;
  badge: { variant: "open" | "upcoming" | "closed"; label: string };
  title: string;
  button: { label: string; variant: "primary" | "secondary" };
  /** 모임 시작 시각이 지났는지 */
  isPast: boolean;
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

/*
 * TODO: "모집예정" 배지 / "오픈 알림 받기" 버튼 - 백엔드 API 없어서 주석 처리
 * - 모임에 "신청 오픈 예정" 상태/필드가 없음 (MeetupStatus는 DRAFT/PUBLISHED/CANCELLED/COMPLETED뿐, applyOpensAt 같은 필드 없음)
 * - 오픈 알림 신청 API, 푸시 알림(APNs/FCM) 발송 수단도 없음
 * - 기존엔 canApply=false면 모집예정/오픈 알림 받기로 표시했는데, 공개(PUBLISHED)된 시작 전 모임에서
 *   canApply가 false인 경우는 정원 마감뿐이라 마감된 모임에 "오픈 알림 받기"가 뜨는 문제가 있었음
 * - 그래서 지금은 신청 불가(정원 마감 포함)를 모두 "모집완료"로 표시
 * - 백엔드에 오픈 예정 필드 + 알림 API가 생기면 아래 분기 복구 후 오픈 예정 조건으로 교체할 것
 *     : { variant: "upcoming", label: "모집예정" }
 *     : { label: "오픈 알림 받기", variant: "secondary" }
 */
function getBadge(canApply: boolean, isPast: boolean): Meetup["badge"] {
  if (isPast || !canApply) return { variant: "closed", label: "모집완료" };
  return { variant: "open", label: "모집중" };
}

function getButton(canApply: boolean, isPast: boolean): Meetup["button"] {
  if (isPast || !canApply) return { label: "모집완료", variant: "secondary" };
  return { label: "참가 신청하기", variant: "primary" };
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

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

/** 모임 일시 표기 - 예: "2026년 10월 5일 (일) 오후 7:00" */
function formatMeetupDateTime(startsAt: string): string {
  const date = new Date(startsAt);
  const hours = date.getHours();
  const period = hours < 12 ? "오전" : "오후";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${WEEKDAYS[date.getDay()]}) ${period} ${hour12}:${minutes}`;
}

/** 입금 계좌 표기 - 예: "국민은행 123-456-789 (홍길동)". 비어 있는 항목은 빼고 조합 */
function formatBankAccount(meetup: ApiMeetup): string | null {
  const account = [meetup.bankName, meetup.bankAccountNumber]
    .map((value) => value?.trim())
    .filter(Boolean)
    .join(" ");
  const holder = meetup.bankAccountHolder?.trim();
  const text = holder ? `${account} (${holder})`.trim() : account;
  return text || null;
}

/**
 * 외부 지도(구글맵/네이버맵) 검색 링크. API 키 없이 쓰는 공개 URL이라 앱이 없으면 웹으로 열림.
 * 상세 주소가 있으면 주소로, 없으면 장소 이름으로 검색
 */
function getMapLinks(meetup: ApiMeetup): { googleMapUrl: string; naverMapUrl: string } {
  const query = encodeURIComponent(meetup.locationAddress?.trim() || meetup.locationName);
  return {
    googleMapUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
    naverMapUrl: `https://map.naver.com/p/search/${query}`,
  };
}

/** 여러 줄 텍스트를 줄 단위 배열로 변환. 비어 있으면 빈 배열 */
function toLines(text: string | null | undefined): string[] {
  return text?.trim() ? text.split("\n") : [];
}

/** 홈/모임 상세 API 응답을 화면용 Meetup 카드 데이터로 변환 */
export function mapApiMeetupToCard(meetup: ApiMeetup, index: number): Meetup {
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
    isPast,
    detail: {
      intro: [formatMeetupDateTime(meetup.startsAt), ...toLines(meetup.description)],
      host: {
        name: meetup.hostName,
        // 주최자 사진/국적은 API에 없어서 코넥트 로고 + 한국 국기로 고정
        avatar: konnectLogoImg,
        nationalityCode: "KR",
      },
      // 어드민에서 "모임 컨텐츠"로 입력받는 필드가 API상 hostDescription
      content: toLines(meetup.hostDescription),
      price: formatPrice(meetup.priceAmount, meetup.currency),
      bankAccount: formatBankAccount(meetup),
      location: {
        name: meetup.locationName,
        address: meetup.locationAddress?.trim() || null,
        guide: toLines(meetup.locationGuide),
        ...getMapLinks(meetup),
      },
      // TODO: 지도 이미지 - 실제 지도 연동 전까지 보류
      // mapImage: mapImg,
      // TODO: 앱 출시 후 스토어 다운로드 링크 한 줄 추가
      shareText: [
        `[KONNECT] ${meetup.title}`,
        `📅 ${formatMeetupDateTime(meetup.startsAt)}`,
        `📍 ${meetup.locationName}`,
      ].join("\n"),
    },
  };
}
