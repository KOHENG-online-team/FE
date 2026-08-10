import { useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeBackground from "../../components/home/HomeBackground";
import SocialTabs from "../../components/home/SocialTabs";
import PostCard from "../../components/community/PostCard";
import CircleGlassButton from "../../components/CircleGlassButton";
import writeIcon from "../../assets/imgs/community/write.svg";
import { communityPosts } from "./communityData";

type SortOrder = "latest" | "popular";

function Community() {
  const [sort, setSort] = useState<SortOrder>("latest");
  const navigate = useNavigate();

  return (
    <div className="relative isolate w-full h-full bg-white overflow-hidden">
      <HomeBackground />

      <div className="absolute left-4 top-20.5 w-89.5">
        <SocialTabs
          active="community"
          onOpenMyPage={() => navigate("/mypage")}
        />
      </div>

      <div className="absolute left-4 top-36.5 flex gap-1 items-center">
        <button
          type="button"
          onClick={() => setSort("latest")}
          className={`px-2.5 py-2 rounded-xl text-[0.875rem] font-bold ${
            sort === "latest" ? "bg-gray-90 text-white" : "bg-gray-20 text-gray-50"
          }`}
        >
          최신순
        </button>
        <button
          type="button"
          onClick={() => setSort("popular")}
          className={`px-2.5 py-2 rounded-xl text-[0.875rem] font-bold ${
            sort === "popular" ? "bg-gray-90 text-white" : "bg-gray-20 text-gray-50"
          }`}
        >
          인기순
        </button>
      </div>

      <div
        className="absolute left-4 top-47.5 bottom-0 w-89.5 pb-8 flex flex-col gap-4 items-start overflow-y-auto overflow-x-clip"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
          maskImage:
            "linear-gradient(to bottom, transparent 0, black 1.25rem)",
        }}
      >
        {communityPosts.map((post) => (
          <PostCard
            key={post.id}
            {...post}
            onClick={() => navigate(`/home/community/${post.id}`)}
          />
        ))}
      </div>

      <CircleGlassButton
        ariaLabel="글쓰기"
        onClick={() => navigate("/home/community/write")}
        className="absolute right-6.5 bottom-10 size-15"
      >
        <img src={writeIcon} alt="" className="size-7" />
      </CircleGlassButton>
    </div>
  );
}

export default Community;
