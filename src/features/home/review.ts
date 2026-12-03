// 디자이너가 준 인물 사진은 미국인 리뷰에만 사용, 나머지는 기본 프로필 이미지
import profileImg from "../../assets/imgs/home/profile.png";
import defaultProfileImg from "../../assets/imgs/common/default-profile.svg";

export interface ExperienceReview {
  /** 리뷰 문구 번역 키(home.reviews.{id}) */
  id: "linh" | "emily" | "maria" | "yui" | "priya" | "wei";
  name: string;
  avatar: string;
  /** 국기 표시용 ISO 국가 코드 - 이름에 맞춰 흔한 이름의 국가로 지정 */
  nationalityCode: string;
}

// 랜덤 리뷰는 API 연동 없이 mockData를 계속 랜덤으로 보이게함.
export const experienceReviews: ExperienceReview[] = [
  { id: "linh", name: "Linh Nguyen", avatar: defaultProfileImg, nationalityCode: "VN" },
  { id: "emily", name: "Emily Carter", avatar: profileImg, nationalityCode: "US" },
  { id: "maria", name: "Maria Santos", avatar: defaultProfileImg, nationalityCode: "PH" },
  { id: "yui", name: "Yui Sato", avatar: defaultProfileImg, nationalityCode: "JP" },
  { id: "priya", name: "Priya Sharma", avatar: defaultProfileImg, nationalityCode: "IN" },
  { id: "wei", name: "Wei Chen", avatar: defaultProfileImg, nationalityCode: "CN" },
];

export function getRandomExperienceReview(): ExperienceReview {
  return experienceReviews[
    Math.floor(Math.random() * experienceReviews.length)
  ];
}
