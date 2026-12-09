import ProfileImage from "../../../shared/components/ProfileImage";

interface HelpAvatarProps {
  profileImageUrl: string | null;
  isAnonymous: boolean;
  className: string;
}

// TODO: 작성자 국가 코드가 응답에 생기면 프로필 오른쪽 아래에 국기 표시 (docs/api/backend-requests.md)
function HelpAvatar({ profileImageUrl, isAnonymous, className }: HelpAvatarProps) {
  return (
    <ProfileImage
      src={isAnonymous ? null : profileImageUrl}
      className={`shrink-0 ${className}`}
    />
  );
}

export default HelpAvatar;
