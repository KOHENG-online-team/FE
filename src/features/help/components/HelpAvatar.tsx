import { DEFAULT_PROFILE_IMAGE } from "../../../shared/lib/defaultProfileImage";

interface HelpAvatarProps {
  profileImageUrl: string | null;
  isAnonymous: boolean;
  className: string;
}

// TODO: 작성자 국가 코드가 응답에 생기면 프로필 오른쪽 아래에 국기 표시 (docs/api/backend-requests.md)
function HelpAvatar({ profileImageUrl, isAnonymous, className }: HelpAvatarProps) {
  const src = isAnonymous || !profileImageUrl ? DEFAULT_PROFILE_IMAGE : profileImageUrl;
  return <img src={src} alt="" className={`shrink-0 rounded-full object-cover ${className}`} />;
}

export default HelpAvatar;
