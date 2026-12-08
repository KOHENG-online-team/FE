import { useEffect, useRef } from "react";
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
  const unblock = useUnblockUser();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const users = data?.pages.flatMap((page) => page.items) ?? [];

  // 목록 끝이 화면에 보이면 다음 페이지를 불러옴
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasNextPage) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isFetchingNextPage) void fetchNextPage();
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleUnblock = (userId: string) => {
    unblock.mutate(userId, {
      onSuccess: () => showToast(t("mypage.unblocked")),
      onError: () => showToast(t("mypage.unblockFailed")),
    });
  };

  const emptyMessage = isError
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
                onUnblock={() => handleUnblock(user.id)}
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
