import { useState } from "react";
import { useTranslation } from "react-i18next";
import SubGnb from "../../shared/components/SubGnb";
import EmptyMessage from "../../shared/components/EmptyMessage";
import { useToast } from "../../shared/hooks/useToast";
import { BlockedUserRow, useBlockedUsers, useUnblockUser } from "../../features/mypage";
import {
  useHelpAuthorBlocks,
  useUnblockHelpAuthor,
  type HelpAuthorBlock,
} from "../../features/help";

interface BlockEntry {
  key: string;
  name: string;
  profileImageUrl: string | null;
  createdAt: string;
  unblock: () => Promise<unknown>;
}

// 커뮤니티 차단과 도움 차단을 한 목록에 최근 차단 순으로 보여줌
function BlockedUsers() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const userBlocks = useBlockedUsers();
  const helpBlocks = useHelpAuthorBlocks();
  const unblockUser = useUnblockUser();
  const unblockHelpAuthor = useUnblockHelpAuthor();
  // 해제 후 목록을 다시 불러오는 동안 같은 줄을 또 누르지 않도록 바로 숨김
  const [unblockedKeys, setUnblockedKeys] = useState<string[]>([]);
  const [pendingKey, setPendingKey] = useState<string | null>(null);

  // TODO: 이름 있는 작성자의 도움 차단을 일반 사용자 차단과 합칠지 백엔드 확인 중 (지금은 이름 없이 내려옴)
  // 서버가 한국어 이름표를 내려줘서 아는 종류는 언어에 맞게 직접 표시
  const getHelpBlockName = (block: HelpAuthorBlock) =>
    block.scope === "REQUEST"
      ? t("mypage.hiddenAnonymousRequest")
      : block.scope === "AUTHOR"
        ? t("mypage.blockedHelpAuthor")
        : block.label;

  const entries: BlockEntry[] = [
    ...(userBlocks.data ?? []).map(({ user, createdAt }) => ({
      key: `user-${user.id}`,
      name: user.name || t("common.nameNotSet"),
      profileImageUrl: user.profileImageUrl,
      createdAt,
      unblock: () => unblockUser.mutateAsync(user.id),
    })),
    ...(helpBlocks.data ?? []).map((block) => ({
      key: `help-${block.id}`,
      name: getHelpBlockName(block),
      profileImageUrl: null,
      createdAt: block.createdAt,
      unblock: () => unblockHelpAuthor.mutateAsync(block.id),
    })),
  ]
    .filter(({ key }) => !unblockedKeys.includes(key))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const handleUnblock = async (entry: BlockEntry) => {
    setPendingKey(entry.key);
    try {
      await entry.unblock();
      setUnblockedKeys((prev) => [...prev, entry.key]);
      showToast(t("mypage.unblocked"));
    } catch {
      showToast(t("mypage.unblockFailed"));
    } finally {
      setPendingKey(null);
    }
  };

  // 이미 불러온 목록이 있으면 재조회 실패에도 목록을 유지
  const isLoadFailed =
    (userBlocks.isError && !userBlocks.data) || (helpBlocks.isError && !helpBlocks.data);
  const isLoading = userBlocks.isPending || helpBlocks.isPending;
  const emptyMessage = isLoadFailed
    ? t("mypage.blockedLoadFailed")
    : !isLoading && entries.length === 0
      ? t("mypage.noBlockedUsers")
      : null;

  return (
    <div className="relative w-full h-full bg-gray-10 overflow-hidden">
      <SubGnb title={t("mypage.blockedUsers")} />

      {emptyMessage ? (
        <EmptyMessage message={emptyMessage} />
      ) : (
        !isLoading && (
          <div className="absolute inset-x-0 top-33 bottom-0 px-4 pb-8 overflow-y-auto scrollbar-hide">
            {entries.map((entry, i) => (
              <div key={entry.key}>
                {i > 0 && <div className="h-px my-4 bg-gray-30" />}
                <BlockedUserRow
                  name={entry.name}
                  profileImageUrl={entry.profileImageUrl}
                  onUnblock={() => void handleUnblock(entry)}
                  disabled={pendingKey === entry.key}
                />
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}

export default BlockedUsers;
