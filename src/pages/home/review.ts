import profileImg from "../../assets/imgs/home/profile.png";
import countryImg from "../../assets/imgs/home/country.png";

export interface ExperienceReview {
  name: string;
  avatar: string;
  flag: string;
  lines: string[];
}

// TODO: API 연동 후 목데이터 제거, 서버에서 랜덤 리뷰 하나를 받아오도록 교체
export const experienceReviews: ExperienceReview[] = [
  {
    name: "Sofia Rossi",
    avatar: profileImg,
    flag: countryImg,
    lines: [
      "처음엔 조금 긴장했는데 다들 먼저 말을 걸어줘서 편하게 대화할 수 있었어요. 모임 끝나고 지금도 연락하고 있어요!",
    ],
  },
  {
    name: "Liam Carter",
    avatar: profileImg,
    flag: countryImg,
    lines: [
      "한국에 와서 가장 잘한 일 같아요. 지금도 그날 만난 친구들과 자주 만나요.",
    ],
  },
  {
    name: "Emma Dubois",
    avatar: profileImg,
    flag: countryImg,
    lines: ["혼자 참가했는데도 전혀 어색하지 않았고 분위기가 정말 편했어요."],
  },
  {
    name: "Emma Dubois",
    avatar: profileImg,
    flag: countryImg,
    lines: [
      "여러 나라 친구들을 만나고 한국 생활 정보도 많이 얻을 수 있었어요.",
    ],
  },
  {
    name: "Emma Dubois",
    avatar: profileImg,
    flag: countryImg,
    lines: ["혼자 온 사람들이 많아서 부담 없었고 금방 친해질 수 있었어요."],
  },
  {
    name: "Emma Dubois",
    avatar: profileImg,
    flag: countryImg,
    lines: ["좋은 사람들을 많이 만나 한국 생활이 훨씬 즐거워졌어요."],
  },
];

export function getRandomExperienceReview(): ExperienceReview {
  return experienceReviews[
    Math.floor(Math.random() * experienceReviews.length)
  ];
}
