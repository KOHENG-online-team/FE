// 경로 문자열은 이 파일에서만 정의 (docs/routing.md)

/** 라우트 정의·matchPath용 패턴 */
export const ROUTE_PATHS = {
  onboarding: "/onboarding/:step",
  verify: "/auth/verify",
  verifyComplete: "/auth/verify/complete",
  home: "/home",
  help: "/help",
  helpWrite: "/help/write",
  helpDetail: "/help/:id",
  helpAnswerWrite: "/help/:id/answer",
  meetupDetail: "/meetup/:id",
  community: "/community",
  communityWrite: "/community/write",
  communityPost: "/community/:id",
  notifications: "/notifications",
  mypage: "/mypage",
  countrySelect: "/mypage/country",
  myFieldSelect: "/mypage/field",
  blockedUsers: "/mypage/blocked",
} as const;

/** navigate·Navigate에 넘기는 실제 경로 */
export const ROUTES = {
  onboarding: (step: number) => `/onboarding/${step}`,
  verify: ROUTE_PATHS.verify,
  verifyComplete: ROUTE_PATHS.verifyComplete,
  home: ROUTE_PATHS.home,
  help: ROUTE_PATHS.help,
  helpWrite: ROUTE_PATHS.helpWrite,
  helpDetail: (id: string) => `/help/${encodeURIComponent(id)}`,
  helpAnswerWrite: (id: string) => `/help/${encodeURIComponent(id)}/answer`,
  meetupDetail: (id: string) => `/meetup/${encodeURIComponent(id)}`,
  community: ROUTE_PATHS.community,
  communityWrite: ROUTE_PATHS.communityWrite,
  communityPost: (id: string) => `/community/${encodeURIComponent(id)}`,
  notifications: ROUTE_PATHS.notifications,
  mypage: ROUTE_PATHS.mypage,
  countrySelect: ROUTE_PATHS.countrySelect,
  myFieldSelect: ROUTE_PATHS.myFieldSelect,
  blockedUsers: ROUTE_PATHS.blockedUsers,
} as const;
