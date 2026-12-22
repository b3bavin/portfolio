import { describe, expect, it } from "vitest";
import {
  getCodolioActivityCalendar,
  getCodolioHeatmapCells,
  getCodolioLeetCodeStats,
  type CodolioProfileResponse,
} from "./codolio-activity";

function toTimestamp(date: string) {
  return String(Date.parse(`${date}T00:00:00Z`) / 1000);
}

describe("Codolio activity", () => {
  it("uses the linked LeetCode profile counts as a fallback stats source", () => {
    const profile: CodolioProfileResponse = {
      data: {
        platformProfiles: {
          platformProfiles: [
            {
              platform: "hackerrank",
              totalQuestionStats: { totalQuestionCounts: 16 },
            },
            {
              platform: "leetcode",
              totalQuestionStats: {
                totalQuestionCounts: 51,
                easyQuestionCounts: 21,
                mediumQuestionCounts: 26,
                hardQuestionCounts: 4,
              },
            },
          ],
        },
      },
    };

    expect(getCodolioLeetCodeStats(profile)).toEqual({
      totalSolved: 51,
      easySolved: 21,
      mediumSolved: 26,
      hardSolved: 4,
      ranking: null,
      acceptanceRate: null,
    });
  });

  it("merges activity from all linked coding platforms by UTC date", () => {
    const profile: CodolioProfileResponse = {
      data: {
        platformProfiles: {
          platformProfiles: [
            {
              dailyActivityStatsResponse: {
                submissionCalendar: {
                  [toTimestamp("2026-01-03")]: 2,
                  [toTimestamp("2026-01-04")]: 1,
                },
              },
            },
            {
              dailyActivityStatsResponse: {
                submissionCalendar: {
                  [toTimestamp("2026-01-03")]: 4,
                  [toTimestamp("2026-01-04")]: 0,
                },
              },
            },
          ],
        },
      },
    };

    expect(getCodolioActivityCalendar(profile)).toEqual({
      "2026-01-03": 6,
      "2026-01-04": 1,
    });
  });

  it("renders the full available activity range through today", () => {
    const cells = getCodolioHeatmapCells(
      { "2020-01-01": 1, "2026-04-04": 5 },
      new Date("2026-04-05T12:00:00Z"),
    );

    expect(cells[0]).toEqual({ date: "2019-12-29", count: 0 });
    expect(cells.at(-1)).toEqual({ date: "2026-04-05", count: 0 });
    expect(cells.find(({ date }) => date === "2026-04-04")).toEqual({
      date: "2026-04-04",
      count: 5,
    });
    expect(cells.length).toBeGreaterThan(365);
  });

  it("returns no cells when there is no recorded activity", () => {
    expect(getCodolioHeatmapCells({})).toEqual([]);
  });
});
