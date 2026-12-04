import { useState } from "react";
import { useTranslation } from "react-i18next";
import ActionSheet from "../../../shared/components/ActionSheet";
import { useToast } from "../../../shared/hooks/useToast";
import { useUpdateProfile } from "../hooks/useUpdateProfile";

interface ProfileEditSheetProps {
  currentName: string | null | undefined;
  hasPhoto: boolean;
  onUploadPhoto: () => void;
  onResetPhoto: () => void;
  onClose: () => void;
}

function ProfileEditSheet({
  currentName,
  hasPhoto,
  onUploadPhoto,
  onResetPhoto,
  onClose,
}: ProfileEditSheetProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const updateProfile = useUpdateProfile();
  const [editingNickname, setEditingNickname] = useState(false);
  const [nicknameInput, setNicknameInput] = useState("");

  const handleSaveNickname = async () => {
    setEditingNickname(false);
    const trimmed = nicknameInput.trim();
    if (!trimmed || trimmed === currentName) return;
    try {
      await updateProfile.mutateAsync({ name: trimmed });
    } catch {
      showToast(t("mypage.nicknameFailed"));
    }
  };

  return (
    <div className="absolute inset-0 z-10">
      <button
        type="button"
        aria-label={t("common.close")}
        onClick={onClose}
        className="absolute inset-0"
      />
      <ActionSheet
        instant
        buttons={[
          {
            label: t("mypage.uploadPhoto"),
            variant: "default",
            onClick: onUploadPhoto,
          },
          ...(hasPhoto
            ? [
                {
                  label: t("mypage.resetPhoto"),
                  variant: "default" as const,
                  onClick: onResetPhoto,
                },
              ]
            : []),
          editingNickname
            ? {
                label: t("mypage.changeNickname"),
                renderCustom: () => (
                  <input
                    autoFocus
                    value={nicknameInput}
                    onChange={(e) => setNicknameInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") e.currentTarget.blur();
                    }}
                    onBlur={handleSaveNickname}
                    placeholder={t("mypage.nicknamePlaceholder")}
                    className="h-[3rem] w-full rounded-full bg-[rgba(120,120,128,0.16)] text-body font-medium text-black text-center px-4 outline-none"
                  />
                ),
              }
            : {
                label: t("mypage.changeNickname"),
                variant: "default",
                onClick: () => {
                  setNicknameInput(currentName ?? "");
                  setEditingNickname(true);
                },
              },
          {
            label: t("common.cancel"),
            variant: "destructive",
            onClick: onClose,
          },
        ]}
      />
    </div>
  );
}

export default ProfileEditSheet;
