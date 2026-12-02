/**
 * 텍스트를 클립보드에 복사하고 성공 여부를 반환.
 * Clipboard API는 보안 컨텍스트에서만 동작해 iOS 웹뷰(capacitor:// 스킴) 등에서 막힐 수 있으므로,
 * 실패하면 숨긴 textarea + execCommand("copy") 방식으로 한 번 더 시도한다.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 아래 대체 방식으로 재시도
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  // 화면 밖에 두되, iOS에서 포커스 시 확대/스크롤되지 않도록 고정 위치 + 16px 글자 크기
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  textarea.style.fontSize = "16px";
  document.body.appendChild(textarea);
  try {
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}
