// 디자이너가 준 인물 사진은 미국인 리뷰에만 사용, 나머지는 기본 프로필 이미지
import profileImg from "../../assets/imgs/home/profile.png";
import defaultProfileImg from "../../assets/imgs/common/default-profile.svg";

export interface ExperienceReview {
  name: string;
  avatar: string;
  /** 국기 표시용 ISO 국가 코드 - 이름에 맞춰 흔한 이름의 국가로 지정 */
  nationalityCode: string;
  lines: string[];
}

// 랜덤 리뷰는 API 연동 없이 mockData를 계속 랜덤으로 보이게함.
export const experienceReviews: ExperienceReview[] = [
  {
    name: "Linh Nguyen",
    avatar: defaultProfileImg,
    nationalityCode: "VN",
    lines: [
      "처음엔 조금 긴장했는데 다들 먼저 말을 걸어줘서 편하게 대화할 수 있었어요. 모임 끝나고 지금도 연락하고 있어요!",
    ],
  },
  {
    name: "Emily Carter",
    avatar: profileImg,
    nationalityCode: "US",
    lines: [
      "한국에 와서 가장 잘한 일 같아요. 지금도 그날 만난 친구들과 자주 만나요.",
    ],
  },
  {
    name: "Maria Santos",
    avatar: defaultProfileImg,
    nationalityCode: "PH",
    lines: ["혼자 참가했는데도 전혀 어색하지 않았고 분위기가 정말 편했어요."],
  },
  {
    name: "Yui Sato",
    avatar: defaultProfileImg,
    nationalityCode: "JP",
    lines: [
      "여러 나라 친구들을 만나고 한국 생활 정보도 많이 얻을 수 있었어요.",
    ],
  },
  {
    name: "Priya Sharma",
    avatar: defaultProfileImg,
    nationalityCode: "IN",
    lines: ["혼자 온 사람들이 많아서 부담 없었고 금방 친해질 수 있었어요."],
  },
  {
    name: "Wei Chen",
    avatar: defaultProfileImg,
    nationalityCode: "CN",
    lines: ["좋은 사람들을 많이 만나 한국 생활이 훨씬 즐거워졌어요."],
  },
];

export function getRandomExperienceReview(): ExperienceReview {
  return experienceReviews[
    Math.floor(Math.random() * experienceReviews.length)
  ];
}
