export interface StreakResult {
  currentStreak: number;
  longestStreak: number;
}

export function calculateStreaks(
  contributionDays: Array<{ date: string; contributionCount: number }>,
  today = new Date(),
): StreakResult {
  const activeDates = new Set(
    contributionDays.filter((day) => day.contributionCount > 0).map((day) => day.date),
  );

  const dates = [...activeDates].sort();
  let longestStreak = 0;
  let run = 0;
  let previous: Date | null = null;

  for (const dateString of dates) {
    const date = new Date(`${dateString}T00:00:00Z`);
    const isConsecutive = previous !== null &&
      date.getTime() - previous.getTime() === 86_400_000;
    run = isConsecutive ? run + 1 : 1;
    longestStreak = Math.max(longestStreak, run);
    previous = date;
  }

  const todayUtc = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const todayKey = todayUtc.toISOString().slice(0, 10);
  const yesterdayKey = new Date(todayUtc.getTime() - 86_400_000).toISOString().slice(0, 10);
  let cursor = activeDates.has(todayKey) ? todayUtc : new Date(todayUtc.getTime() - 86_400_000);
  let currentStreak = 0;

  if (activeDates.has(todayKey) || activeDates.has(yesterdayKey)) {
    while (activeDates.has(cursor.toISOString().slice(0, 10))) {
      currentStreak += 1;
      cursor = new Date(cursor.getTime() - 86_400_000);
    }
  }

  return { currentStreak, longestStreak };
}
