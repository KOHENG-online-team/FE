export const homeKeys = {
  monthlyFriends: (year: number, month: number) =>
    ["friends", "monthly", year, month] as const,
};
