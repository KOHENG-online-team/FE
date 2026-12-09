import { useState } from "react";
import { DEFAULT_PROFILE_IMAGE } from "../lib/defaultProfileImage";

interface ProfileImageProps {
  src: string | null | undefined;
  className: string;
  alt?: string;
}

// 사진이 없거나 주소가 깨졌으면 기본 프로필을 보여줌
function ProfileImage({ src, className, alt = "" }: ProfileImageProps) {
  // 실패한 주소를 기억해서 사진이 바뀌면 다시 시도함
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const shown = src && src !== failedSrc ? src : DEFAULT_PROFILE_IMAGE;
  return (
    <img
      src={shown}
      alt={alt}
      onError={() => {
        if (src) setFailedSrc(src);
      }}
      className={`rounded-full object-cover ${className}`}
    />
  );
}

export default ProfileImage;
