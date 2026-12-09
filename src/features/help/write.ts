// 도움 요청·답변 작성 공통 제한
export const HELP_BODY_MAX = 500;
export const HELP_PHOTO_MAX = 3;
const HELP_PHOTO_MAX_SIZE = 5 * 1024 * 1024;

// multipart로 보내면 브라우저가 줄바꿈을 \r\n(2글자)로 바꿔 서버 500자 검사에 걸리므로 줄바꿈을 2글자로 셈
export const measureHelpBody = (value: string) =>
  value.length + (value.match(/\n/g)?.length ?? 0);

/** 첨부할 수 없는 사진이면 안내 문구 키, 괜찮으면 null */
export function getHelpPhotoError(file: File): "auth.imageOnly" | "auth.imageTooLarge" | null {
  if (!file.type.startsWith("image/")) return "auth.imageOnly";
  if (file.size > HELP_PHOTO_MAX_SIZE) return "auth.imageTooLarge";
  return null;
}
