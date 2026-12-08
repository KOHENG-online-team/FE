// 디자이너가 준 인물 사진은 미국인 리뷰에만 사용, 나머지는 기본 프로필 이미지
import profileImg from "../../assets/imgs/home/profile.png";
import { DEFAULT_PROFILE_IMAGE } from "../../shared/lib/defaultProfileImage";

export interface ExperienceReview {
  /** 리뷰 문구 번역 키(home.reviews.{id}) */
  id: "linh" | "emily" | "maria" | "yui" | "priya" | "wei";
  name: string;
  avatar: string;
  nationalityCode: string;
}

// 리뷰 API가 없어 고정 데이터에서 랜덤으로 보여줌
export const experienceReviews: ExperienceReview[] = [
  { id: "linh", name: "Linh Nguyen", avatar: DEFAULT_PROFILE_IMAGE, nationalityCode: "VN" },
  { id: "emily", name: "Emily Carter", avatar: profileImg, nationalityCode: "US" },
  { id: "maria", name: "Maria Santos", avatar: DEFAULT_PROFILE_IMAGE, nationalityCode: "PH" },
  { id: "yui", name: "Yui Sato", avatar: DEFAULT_PROFILE_IMAGE, nationalityCode: "JP" },
  { id: "priya", name: "Priya Sharma", avatar: DEFAULT_PROFILE_IMAGE, nationalityCode: "IN" },
  { id: "wei", name: "Wei Chen", avatar: DEFAULT_PROFILE_IMAGE, nationalityCode: "CN" },
];

export function getRandomExperienceReview(): ExperienceReview {
  return experienceReviews[
    Math.floor(Math.random() * experienceReviews.length)
  ];
}
