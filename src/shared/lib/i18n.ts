import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { Capacitor } from "@capacitor/core";
import { Device } from "@capacitor/device";
import type { AppLanguage } from "../api/types";
import ko from "../../locales/ko.json";
import en from "../../locales/en.json";
import zh from "../../locales/zh.json";

// 언어는 시작 시 한 번 정하고 바꾸지 않으므로 컴포넌트 밖에서도 i18n.t를 바로 써도 됨
// TODO: 서버 selectedLanguage와 동기화

const SUPPORTED_LANGUAGES: readonly AppLanguage[] = ["ko", "en", "zh"];
const FALLBACK_LANGUAGE: AppLanguage = "en";

/** 날짜·숫자 포맷(Intl)과 <html lang>에 쓰는 로케일. zh는 간체 */
const INTL_LOCALE: Record<AppLanguage, string> = {
  ko: "ko-KR",
  en: "en-US",
  zh: "zh-CN",
};

// en/zh에 빠진 키가 있으면 타입 에러가 나도록 ko 구조로 검사
const resources = {
  ko: { translation: ko },
  en: { translation: en satisfies typeof ko },
  zh: { translation: zh satisfies typeof ko },
};

declare module "i18next" {
  interface CustomTypeOptions {
    resources: (typeof resources)["ko"];
  }
}

// 초기화 실패 시 i18n.language가 비어 있을 수 있어 undefined도 받음
function toAppLanguage(code: string | undefined): AppLanguage {
  const base = code?.toLowerCase().split(/[-_]/)[0];
  return SUPPORTED_LANGUAGES.find((lang) => lang === base) ?? FALLBACK_LANGUAGE;
}

// iOS 웹뷰의 navigator.language는 폰 언어가 아니라 앱 기본 언어를 줄 수 있어서 네이티브에서 읽음
async function detectDeviceLanguage(): Promise<string> {
  if (Capacitor.isNativePlatform()) {
    try {
      return (await Device.getLanguageCode()).value;
    } catch (error) {
      console.error("[i18n] 기기 언어 조회 실패", error);
    }
  }
  return navigator.language;
}

export async function initI18n(): Promise<void> {
  const language = toAppLanguage(await detectDeviceLanguage());
  document.documentElement.lang = INTL_LOCALE[language];

  await i18n.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: FALLBACK_LANGUAGE,
    // React가 이스케이프하므로 중복 이스케이프 방지
    interpolation: { escapeValue: false },
  });
}

export function getIntlLocale(): string {
  return INTL_LOCALE[toAppLanguage(i18n.language)];
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat(getIntlLocale()).format(value);
}
