import profileImg from "../../assets/imgs/home/profile.png";
import countryImg from "../../assets/imgs/home/country.png";

export interface CommunityPost {
  id: number;
  author: { name: string; avatar: string; flag: string };
  timestamp: string;
  title: string;
  body: string[];
  likes: number;
  comments: number;
}

export const communityPosts: CommunityPost[] = [
  {
    id: 1,
    author: { name: "Sofia Rossi", avatar: profileImg, flag: countryImg },
    timestamp: "8/4 12:23",
    title: "제목 위치입니다",
    body: [
      "처음엔 조금 긴장했는데 다들 먼저 말을 걸어줘서 편하게",
      "대화할 수 있었어요. 모임 끝나고 지금도 연락하고 있...",
    ],
    likes: 0,
    comments: 0,
  },
  {
    id: 2,
    author: { name: "Sofia Rossi", avatar: profileImg, flag: countryImg },
    timestamp: "8/4 12:23",
    title: "제목 위치입니다",
    body: [
      "처음엔 조금 긴장했는데 다들 먼저 말을 걸어줘서 편하게",
      "대화할 수 있었어요. 모임 끝나고 지금도 연락하고 있...",
    ],
    likes: 0,
    comments: 0,
  },
];
