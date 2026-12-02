import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeBackground from "../../shared/components/HomeBackground";
import SocialTabs from "../../shared/components/SocialTabs";
import PostCard from "../../features/community/components/PostCard";
import CircleGlassButton from "../../shared/components/CircleGlassButton";
import writeIcon from "../../assets/imgs/community/write.svg";
// import { communityPosts } from "../../features/community/communityData"; // 더미 데이터 - 이제 API에서 불러옴
import { mapApiPostToUi, type CommunityPost } from "../../features/community/communityData";
import { communityApi } from "../../shared/api";
import { ROUTES } from "../../shared/lib/routes";

type SortOrder = "latest" | "popular";

function Community() {
  const [sort, setSort] = useState<SortOrder>("latest");
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    communityApi
      .getCommunityPosts()
      .then((res) => {
        if (!cancelled) setPosts(res.items.map(mapApiPostToUi));
      })
      // 사용자에게는 노출하지 않고 개발자 확인용으로만 콘솔에 기록
      .catch((error) => {
        if (!cancelled)
          console.error("[Community] getCommunityPosts 실패", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // API에 인기순 정렬 파라미터가 없어서 받아온 목록을 프론트에서 정렬
  const communityPosts =
    sort === "popular" ? [...posts].sort((a, b) => b.likes - a.likes) : posts;

  return (
    <div className="relative isolate w-full h-full bg-white overflow-hidden">
      <HomeBackground />

      <div className="absolute inset-x-4 top-20.5">
        <SocialTabs
          active="community"
          onOpenMyPage={() => navigate(ROUTES.mypage)}
        />
      </div>

      <div className="absolute left-4 top-36.5 flex gap-1 items-center">
        <button
          type="button"
          onClick={() => setSort("latest")}
          className={`px-2.5 py-1.5 rounded-xl text-[0.875rem] font-bold ${
            sort === "latest"
              ? "bg-gray-90 text-white"
              : "bg-gray-20 text-gray-50"
          }`}
        >
          최신순
        </button>
        <button
          type="button"
          onClick={() => setSort("popular")}
          className={`px-2.5 py-1.5 rounded-xl text-[0.875rem] font-bold ${
            sort === "popular"
              ? "bg-gray-90 text-white"
              : "bg-gray-20 text-gray-50"
          }`}
        >
          인기순
        </button>
      </div>

      <div
        className="absolute inset-x-4 top-47.5 bottom-0 pt-5 pb-8 flex flex-col gap-4 items-start overflow-y-auto overflow-x-clip"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
          maskImage: "linear-gradient(to bottom, transparent 0, black 1.25rem)",
        }}
      >
        {communityPosts.map((post) => (
          <PostCard
            key={post.id}
            {...post}
            onClick={() => navigate(ROUTES.communityPost(post.id))}
          />
        ))}
      </div>

      <CircleGlassButton
        ariaLabel="글쓰기"
        onClick={() => navigate(ROUTES.communityWrite)}
        className="absolute right-6.5 bottom-[max(2.5rem,calc(env(safe-area-inset-bottom)+1rem))] size-15"
      >
        <img src={writeIcon} alt="" className="size-7" />
      </CircleGlassButton>
    </div>
  );
}

export default Community;
