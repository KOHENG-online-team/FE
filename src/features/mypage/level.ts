export function getLevelProgress(points: number, minPoints: number, maxPoints: number) {
  const span = maxPoints - minPoints;
  return {
    progress: span > 0 ? Math.min(1, Math.max(0, (points - minPoints) / span)) : 1,
    remaining: Math.max(0, maxPoints - points),
  };
}
