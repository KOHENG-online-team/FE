import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), svgr()],
  server: {
    // 구글 로그인 팝업(accounts.google.com)의 COOP 때문에 opener 연결이 끊겨
    // postMessage/window.close()가 실패하는 문제 방지
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
    },
  },
});
