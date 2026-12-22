export type CodolioProfileResponse = {
  data?: {
    platformProfiles?: {
      platformProfiles?: Array<{
        platform?: string;
        userStats?: {
          rank?: number | null;
        } | null;
        totalQuestionStats?: {
          totalQuestionCounts?: number | null;
          easyQuestionCounts?: number | null;
          mediumQuestionCounts?: number | null;
          hardQuestionCounts?: number | null;
        } | null;
        dailyActivityStatsResponse?: {
          submissionCalendar?: Record<string, number> | null;
        } | null;
      }>;
    };
  };
};

export type CodolioLeetCodeStats = {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number | null;
  acceptanceRate: number | null;
};

export function getCodolioLeetCodeStats(
  profile: CodolioProfileResponse,
): CodolioLeetCodeStats | null {
  const leetcodeProfile = profile.data?.platformProfiles?.platformProfiles?.find(
    (platform) => platform.platform?.toLowerCase() === "leetcode",
  );
  const questions = leetcodeProfile?.totalQuestionStats;
  if (typeof questions?.totalQuestionCounts !== "number") return null;

  return {
    totalSolved: questions.totalQuestionCounts,
    easySolved: questions.easyQuestionCounts ?? 0,
    mediumSolved: questions.mediumQuestionCounts ?? 0,
    hardSolved: questions.hardQuestionCounts ?? 0,
    ranking: leetcodeProfile?.userStats?.rank ?? null,
    acceptanceRate: null,
  };
}

export function getCodolioActivityCalendar(profile: CodolioProfileResponse) {
  const calendar: Record<string, number> = {};
  const profiles = profile.data?.platformProfiles?.platformProfiles ?? [];

  for (const platform of profiles) {
    const activity = platform.dailyActivityStatsResponse?.submissionCalendar ?? {};
    for (const [timestamp, count] of Object.entries(activity)) {
      const date = new Date(Number(timestamp) * 1000);
      if (!Number.isFinite(date.getTime()) || !Number.isFinite(count) || count <= 0) continue;

      const day = date.toISOString().slice(0, 10);
      calendar[day] = (calendar[day] ?? 0) + count;
    }
  }

  return calendar;
}

export function getCodolioHeatmapCells(calendar: Record<string, number>, today = new Date()) {
  const activeDates = Object.keys(calendar)
    .filter((date) => calendar[date] > 0)
    .sort();
  if (activeDates.length === 0) return [];

  const firstActiveDay = new Date(`${activeDates[0]}T00:00:00Z`);
  const start = new Date(firstActiveDay);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());

  const end = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const days = Math.max(0, Math.floor((end.getTime() - start.getTime()) / 86_400_000)) + 1;

  return Array.from({ length: days }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    const key = date.toISOString().slice(0, 10);
    return { date: key, count: calendar[key] ?? 0 };
  });
}
