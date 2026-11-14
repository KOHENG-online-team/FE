// 이용약관 동의 관련 상수/유틸
// Apple 심사 가이드라인 1.2(UGC): 가입·로그인 전에 약관(EULA) 동의를 받아야 함

/** 노션에 웹 게시된 이용약관(커뮤니티 운영정책 포함) 페이지 주소 */
export const TERMS_URL =
  "https://app.notion.com/p/KONNECT-3cd4fb7367a9804199e6cdddc0b2fddf";

const TERMS_AGREED_KEY = "konnect_terms_agreed";

/** 이 기기에서 이전에 약관에 동의하고 로그인한 적이 있는지 */
export function hasAgreedToTerms(): boolean {
  try {
    return localStorage.getItem(TERMS_AGREED_KEY) === "true";
  } catch {
    return false;
  }
}

/** 약관 동의 후 로그인에 성공했을 때 기기에 기록 (재로그인 시 미리 체크용) */
export function saveTermsAgreement(): void {
  try {
    localStorage.setItem(TERMS_AGREED_KEY, "true");
  } catch {
    // 저장 실패해도 다음 로그인 때 다시 체크하면 되므로 무시
  }
}

/** 약관 페이지를 외부 브라우저로 연다 */
export function openTerms(): void {
  if (!TERMS_URL) return;
  window.open(TERMS_URL, "_blank");
}
