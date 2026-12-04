import { useRef, useState, type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import CountryFlag from "../../../shared/components/CountryFlag";
import { useAuth } from "../../../shared/hooks/useAuth";
import { useToast } from "../../../shared/hooks/useToast";
import { ApiError } from "../../../shared/api";
import defaultProfileImg from "../../../assets/imgs/common/default-profile.svg";
import { useUploadProfileImage } from "../hooks/useUploadProfileImage";
import { useDeleteProfileImage } from "../hooks/useDeleteProfileImage";
import ProfileEditSheet from "./ProfileEditSheet";

function getPhotoUploadErrorKey(error: ApiError) {
  if (error.status === 400) return "mypage.photoFormat" as const;
  if (error.status === 413) return "mypage.photoTooLarge" as const;
  return "common.uploadFailed" as const;
}

// 편집 메뉴의 배경이 화면 전체를 덮도록 Fragment로 페이지 바로 아래에 그림 (메뉴는 z-10으로 하단 버튼보다 위)
function ProfileSection() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { user } = useAuth();
  const uploadProfileImage = useUploadProfileImage();
  const deleteProfileImage = useDeleteProfileImage();
  const [showEditSheet, setShowEditSheet] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const handleUploadPhoto = () => {
    setShowEditSheet(false);
    photoInputRef.current?.click();
  };

  const handleResetPhoto = async () => {
    setShowEditSheet(false);
    try {
      await deleteProfileImage.mutateAsync();
    } catch {
      showToast(t("mypage.resetPhotoFailed"));
    }
  };

  const handlePhotoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setPreviewPhoto(previewUrl);

    try {
      await uploadProfileImage.mutateAsync(file);
    } catch (error) {
      if (error instanceof ApiError) {
        showToast(t(getPhotoUploadErrorKey(error)));
      }
    } finally {
      URL.revokeObjectURL(previewUrl);
      setPreviewPhoto(null);
    }
  };

  return (
    <>
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePhotoChange}
      />

      <div className="absolute inset-x-4 top-36.25 flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <div className="relative shrink-0 size-15">
            <img
              src={previewPhoto ?? user?.profileImageUrl ?? defaultProfileImg}
              alt=""
              className="absolute inset-0 size-full rounded-full object-cover"
            />
            <CountryFlag
              nationalityCode={user?.nationalityCode ?? null}
              size={24}
              className="absolute left-9 top-9"
            />
          </div>
          <p className="text-body font-medium text-gray-80">
            {user?.name || t("common.nameNotSet")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowEditSheet(true)}
          className="text-label-1 font-normal text-gray-70 underline"
        >
          {t("mypage.edit")}
        </button>
      </div>

      {showEditSheet && (
        <ProfileEditSheet
          currentName={user?.name}
          hasPhoto={!!user?.profileImageUrl}
          onUploadPhoto={handleUploadPhoto}
          onResetPhoto={handleResetPhoto}
          onClose={() => setShowEditSheet(false)}
        />
      )}
    </>
  );
}

export default ProfileSection;
