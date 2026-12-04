import week1Img from "../../assets/imgs/home/week1.jpg";
import konnectLogoImg from "../../assets/imgs/detail/konnect-logo.png";
import i18n from "i18next";
import { getIntlLocale } from "../../shared/lib/i18n";
import type { Meetup as ApiMeetup } from "./api";

export const cardVignette =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 358 358' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%25' width='100%25' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-6.8222e-15 21.4 -21.4 -1.7498e-14 179 179)'><stop stop-color='rgba(0,0,0,0)' offset='0.65865'/><stop stop-color='rgba(0,0,0,0.4)' offset='1'/></radialGradient></defs></svg>\")";

export interface MeetupDetail {
  intro: string[];
  host: { name: string; avatar: string; nationalityCode: string };
  content: string[];
  price: string;
  bankAccount: string | null;
  location: {
    name: string;
    address: string | null;
    guide: string[];
    googleMapUrl: string;
    naverMapUrl: string;
  };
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
  isPast: boolean;
  detail?: MeetupDetail;
}


function getWeekOfMonth(startsAt: string): number {
  return Math.ceil(new Date(startsAt).getDate() / 7);
}

// canApply는 정원 마감 때도 false라서 "모집완료"는 시작 시각으로 따로 판단
function isPastMeetup(startsAt: string): boolean {
  return new Date(startsAt).getTime() < Date.now();
}

// TODO: 백엔드에 신청 오픈 예정 필드·오픈 알림 API가 생기면 "모집예정" 배지와 "오픈 알림 받기" 버튼 추가
function getBadge(canApply: boolean, isPast: boolean): Meetup["badge"] {
  if (isPast || !canApply) return { variant: "closed", label: i18n.t("meetup.closed") };
  return { variant: "open", label: i18n.t("meetup.recruiting") };
}

function getButton(canApply: boolean, isPast: boolean): Meetup["button"] {
  if (isPast || !canApply) return { label: i18n.t("meetup.closed"), variant: "secondary" };
  return { label: i18n.t("meetup.apply"), variant: "primary" };
}

// TODO: 사진별 팔레트 매핑은 디자이너 확인 후 교체 (지금은 순환)
const TINT_PALETTE = [
  "rgba(63, 43, 154, 0) 50%, rgb(63, 43, 154) 87.849%",
  "rgba(68, 68, 68, 0) 50%, rgb(29, 47, 36) 86.732%",
];

function getTint(index: number): string {
  return TINT_PALETTE[index % TINT_PALETTE.length];
}

function formatPrice(priceAmount: number, currency: string): string {
  const amount = new Intl.NumberFormat(getIntlLocale()).format(priceAmount);
  return currency === "KRW"
    ? i18n.t("meetup.priceKrw", { amount })
    : i18n.t("meetup.priceOther", { amount, currency });
}

function formatMeetupDateTime(startsAt: string): string {
  return new Intl.DateTimeFormat(getIntlLocale(), {
    year: "numeric",
    month: "short",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(startsAt));
}

function formatBankAccount(meetup: ApiMeetup): string | null {
  const account = [meetup.bankName, meetup.bankAccountNumber]
    .map((value) => value?.trim())
    .filter(Boolean)
    .join(" ");
  const holder = meetup.bankAccountHolder?.trim();
  const text = holder ? `${account} (${holder})`.trim() : account;
  return text || null;
}

// API 키 없는 공개 검색 URL이라 지도 앱이 없으면 웹으로 열림
function getMapLinks(meetup: ApiMeetup): { googleMapUrl: string; naverMapUrl: string } {
  const query = encodeURIComponent(meetup.locationAddress?.trim() || meetup.locationName);
  return {
    googleMapUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
    naverMapUrl: `https://map.naver.com/p/search/${query}`,
  };
}

function toLines(text: string | null | undefined): string[] {
  return text?.trim() ? text.split("\n") : [];
}

export function mapApiMeetupToCard(meetup: ApiMeetup, index: number): Meetup {
  const isPast = isPastMeetup(meetup.startsAt);

  return {
    id: meetup.id,
    week: getWeekOfMonth(meetup.startsAt),
    // TODO: imageUrl이 없을 때 쓸 기본 이미지 확정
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
      // 어드민 "모임 컨텐츠" = API hostDescription
      content: toLines(meetup.hostDescription),
      price: formatPrice(meetup.priceAmount, meetup.currency),
      bankAccount: formatBankAccount(meetup),
      location: {
        name: meetup.locationName,
        address: meetup.locationAddress?.trim() || null,
        guide: toLines(meetup.locationGuide),
        ...getMapLinks(meetup),
      },
      // TODO: 스토어 다운로드 링크 한 줄 추가
      shareText: [
        `[KONNECT] ${meetup.title}`,
        `📅 ${formatMeetupDateTime(meetup.startsAt)}`,
        `📍 ${meetup.locationName}`,
      ].join("\n"),
    },
  };
}
