import week1Img from "../../assets/imgs/home/week1.jpg";
import week2Img from "../../assets/imgs/home/week2.png";
import profileImg from "../../assets/imgs/home/profile.png";
import countryImg from "../../assets/imgs/home/country.png";
import mapImg from "../../assets/imgs/home/map.png";

export const months = Array.from({ length: 12 }, (_, i) => `${i + 1}월`);
export const CURRENT_MONTH = "6월";

export interface Attendee {
  name: string;
  avatar: string;
  flag: string;
}

export interface MonthlyAttendance {
  newFriends: number;
  reconnectedFriends: number;
  attendees: Attendee[];
}

export const monthlyAttendance: Record<string, MonthlyAttendance> = {
  "5월": {
    newFriends: 7,
    reconnectedFriends: 8,
    attendees: Array.from({ length: 4 }, () => ({
      name: "Sofia Rossi",
      avatar: profileImg,
      flag: countryImg,
    })),
  },
};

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
  badge: { variant: "open" | "upcoming"; label: string };
  title: string;
  button: { label: string; variant: "primary" | "secondary" };
  detail?: MeetupDetail;
}

export const meetups: Meetup[] = [
  {
    id: "2026-06-1",
    week: 1,
    image: week1Img,
    tint: "rgba(63, 43, 154, 0) 50%, rgb(63, 43, 154) 87.849%",
    badge: { variant: "open", label: "모집중" },
    title: "K-POP 노래방 파티",
    button: { label: "참가 신청하기", variant: "primary" },
    detail: {
      intro: [
        "🎤 K-POP을 함께 부르며 새로운 친구를 만나는 즐거운",
        "노래방 파티입니다!",
      ],
      host: {
        name: "Sofia Rossi",
        avatar: profileImg,
        flag: countryImg,
        message: "안녕하세요!",
      },
      content: [
        "🎤 K-POP을 함께 부르며 새로운 친구를 만나는 즐거운",
        "노래방 파티입니다!",
      ],
      price: "가격 :15,000원",
      location: "전북대학교 전주캠퍼스",
      mapImage: mapImg,
    },
  },
  {
    id: "2026-06-2",
    week: 2,
    image: week2Img,
    tint: "rgba(68, 68, 68, 0) 50%, rgb(29, 47, 36) 86.732%",
    badge: { variant: "upcoming", label: "모집예정" },
    title: "보드게임 & 스낵",
    button: { label: "오픈 알림 받기", variant: "secondary" },
  },
];
