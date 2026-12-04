// Apple 심사 가이드라인 1.2(UGC): 가입·로그인 전에 약관(EULA) 동의를 받아야 함

export const TERMS_URL =
  "https://app.notion.com/p/KONNECT-4184fb7367a980fd99d2e05205a5f4b2";

const TERMS_AGREED_KEY = "konnect_terms_agreed";

export function hasAgreedToTerms(): boolean {
  try {
    return localStorage.getItem(TERMS_AGREED_KEY) === "true";
  } catch {
    return false;
  }
}

export function saveTermsAgreement(): void {
  try {
    localStorage.setItem(TERMS_AGREED_KEY, "true");
  } catch {
    // 저장 실패해도 다음 로그인 때 다시 체크하면 되므로 무시
  }
}

export function openTerms(): void {
  if (!TERMS_URL) return;
  window.open(TERMS_URL, "_blank");
}
