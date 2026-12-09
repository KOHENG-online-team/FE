// 도움 요청·답변 작성 공통 제한
export const HELP_BODY_MAX = 500;
export const HELP_PHOTO_MAX = 3;
const HELP_PHOTO_MAX_SIZE = 5 * 1024 * 1024;

// multipart로 보내면 브라우저가 줄바꿈을 \r\n(2글자)로 바꿔 서버 500자 검사에 걸리므로 줄바꿈을 2글자로 셈
export const measureHelpBody = (value: string) =>
  value.length + (value.match(/\n/g)?.length ?? 0);

type HelpPhotoError = "auth.imageOnly" | "auth.imageTooLarge" | "help.photoLimit";

function getHelpPhotoError(file: File): HelpPhotoError | null {
  if (!file.type.startsWith("image/")) return "auth.imageOnly";
  if (file.size > HELP_PHOTO_MAX_SIZE) return "auth.imageTooLarge";
  return null;
}

/** 고른 사진 중 첨부할 수 있는 것만 남은 칸만큼 더함. 빠진 사진이 있으면 첫 안내 문구 키를 함께 돌려줌 */
export function addHelpPhotos(
  current: File[],
  files: File[],
): { photos: File[]; error: HelpPhotoError | null } {
  let error: HelpPhotoError | null = null;
  const valid = files.filter((file) => {
    const fileError = getHelpPhotoError(file);
    error ??= fileError;
    return !fileError;
  });
  const room = HELP_PHOTO_MAX - current.length;
  if (valid.length > room) error ??= "help.photoLimit";
  return { photos: [...current, ...valid.slice(0, room)], error };
}
