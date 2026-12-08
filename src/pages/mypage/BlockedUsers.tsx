import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import { useToast } from "../../shared/hooks/useToast";
import BlockedUserRow from "../../features/mypage/components/BlockedUserRow";
import { useBlockedUsers } from "../../features/mypage/hooks/useBlockedUsers";
import { useUnblockUser } from "../../features/mypage/hooks/useUnblockUser";

function BlockedUsers() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { data, isPending, isError, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useBlockedUsers();
  // 해제 후 목록을 다시 불러오는 동안 같은 줄을 또 누르지 않도록 바로 숨김
  const [unblockedIds, setUnblockedIds] = useState<string[]>([]);
  const unblock = useUnblockUser();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const users = (data?.pages.flatMap((page) => page.items) ?? []).filter(
    ({ user }) => !unblockedIds.includes(user.id),
  );

  // 목록 끝이 화면에 보이면 다음 페이지를 불러옴
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasNextPage) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isFetchingNextPage && !isError) void fetchNextPage();
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isError, fetchNextPage]);

  const handleUnblock = async (userId: string) => {
    try {
      await unblock.mutateAsync(userId);
      setUnblockedIds((prev) => [...prev, userId]);
      showToast(t("mypage.unblocked"));
    } catch {
      showToast(t("mypage.unblockFailed"));
    }
  };

  // 이미 불러온 목록이 있으면 다음 페이지·재조회 실패에도 목록을 유지
  const emptyMessage = isError && !data
    ? t("mypage.blockedLoadFailed")
    : !isPending && users.length === 0
      ? t("mypage.noBlockedUsers")
      : null;

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <SubGnb title={t("mypage.blockedUsers")} />

      {emptyMessage ? (
        <p className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center text-body text-gray-60">
          {emptyMessage}
        </p>
      ) : (
        <div className="absolute inset-x-0 top-33 bottom-0 px-4 pb-8 overflow-y-auto scrollbar-hide">
          {users.map(({ user }, i) => (
            <div key={user.id}>
              {i > 0 && <div className="h-px my-4 bg-gray-30" />}
              <BlockedUserRow
                user={user}
                onUnblock={() => void handleUnblock(user.id)}
                disabled={unblock.isPending && unblock.variables === user.id}
              />
            </div>
          ))}
          <div ref={sentinelRef} className="h-px" />
        </div>
      )}
    </div>
  );
}

export default BlockedUsers;
