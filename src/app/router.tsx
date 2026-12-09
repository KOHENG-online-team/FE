import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./RootLayout";
import RootRedirect from "./RootRedirect";
import RequireAuth from "./RequireAuth";
import RequireGuest from "./RequireGuest";
import { ROUTE_PATHS } from "../shared/lib/routes";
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
      {
        element: <RequireGuest />,
        children: [
          { path: ROUTE_PATHS.onboarding, element: <OnboardingRoute /> },
        ],
      },
      {
        element: <RequireAuth />,
        children: [
          {
            path: ROUTE_PATHS.home,
            lazy: page(() => import("../pages/home/Home")),
          },
          {
            path: ROUTE_PATHS.help,
            lazy: page(() => import("../pages/help/Help")),
          },
          {
            path: ROUTE_PATHS.helpWrite,
            lazy: page(() => import("../pages/help/HelpWrite")),
          },
          {
            path: ROUTE_PATHS.helpDetail,
            lazy: page(() => import("../pages/help/HelpDetail")),
          },
          {
            path: ROUTE_PATHS.helpAnswerWrite,
            lazy: page(() => import("../pages/help/HelpAnswerWrite")),
          },
          {
            path: ROUTE_PATHS.meetupDetail,
            lazy: page(() => import("../pages/meetup/MeetupDetailRoute")),
          },
          {
            path: ROUTE_PATHS.community,
            lazy: page(() => import("../pages/community/Community")),
          },
          {
            path: ROUTE_PATHS.communityWrite,
            lazy: page(() => import("../pages/community/CommunityWrite")),
          },
          {
            path: ROUTE_PATHS.communityPost,
            lazy: page(() => import("../pages/community/CommunityPostDetail")),
          },
          {
            path: ROUTE_PATHS.notifications,
            lazy: page(() => import("../pages/notification/Notifications")),
          },
          {
            path: ROUTE_PATHS.mypage,
            lazy: page(() => import("../pages/mypage/MyPage")),
          },
          {
            path: ROUTE_PATHS.countrySelect,
            lazy: page(() => import("../pages/mypage/CountrySelect")),
          },
          {
            path: ROUTE_PATHS.myFieldSelect,
            lazy: page(() => import("../pages/mypage/MyFieldSelect")),
          },
          {
            path: ROUTE_PATHS.blockedUsers,
            lazy: page(() => import("../pages/mypage/BlockedUsers")),
          },
          {
            path: ROUTE_PATHS.verify,
            lazy: page(() => import("../pages/auth/SchoolVerify")),
          },
          {
            path: ROUTE_PATHS.verifyComplete,
            lazy: page(() => import("../pages/auth/SchoolVerifyComplete")),
          },
        ],
      },
      { path: "*", element: <RootRedirect /> },
    ],
  },
]);
