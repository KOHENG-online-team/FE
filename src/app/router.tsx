import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./RootLayout";
import RootRedirect from "./RootRedirect";
// 첫 화면이고 배경 영상을 바로 불러와야 해서 lazy 없이 import (단계별 화면은 내부에서 lazy)
import OnboardingRoute from "../pages/onboarding/OnboardingRoute";

/** 화면 파일을 라우트 lazy 형식으로 변환. 다음 화면을 다 불러온 뒤 전환돼 빈 화면이 깜빡이지 않음 */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await load()).default,
});

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    // 하위 경로에서 바로 시작할 때(웹 새로고침) 화면을 불러오는 동안 빈 화면
    HydrateFallback: () => null,
    children: [
      { index: true, element: <RootRedirect /> },
      { path: "/onboarding/:step", element: <OnboardingRoute /> },
      { path: "/home", lazy: page(() => import("../pages/home/Home")) },
      {
        path: "/home/meetup/:id",
        lazy: page(() => import("../pages/meetup/MeetupDetailRoute")),
      },
      {
        path: "/home/community",
        lazy: page(() => import("../pages/community/Community")),
      },
      {
        path: "/home/community/write",
        lazy: page(() => import("../pages/community/CommunityWrite")),
      },
      {
        path: "/home/community/:id",
        lazy: page(() => import("../pages/community/CommunityPostDetail")),
      },
      { path: "/mypage", lazy: page(() => import("../pages/mypage/MyPage")) },
      {
        path: "/mypage/country",
        lazy: page(() => import("../pages/mypage/CountrySelect")),
      },
      { path: "/verify", lazy: page(() => import("../pages/auth/SchoolVerify")) },
      {
        path: "/verify-complete",
        lazy: page(() => import("../pages/auth/SchoolVerifyComplete")),
      },
      { path: "*", element: <RootRedirect /> },
    ],
  },
]);
