import test from "node:test";
import assert from "node:assert/strict";
import { evaluateAchievements } from "./achievements.js";
import { calculateStreaks } from "./streaks.js";
import type { AchievementDefinition, GithubStats } from "../types.js";

const baseStats: GithubStats = {
  login: "tester",
  displayName: "Test User",
  generatedAt: "2026-01-01T00:00:00.000Z",
  periodStart: "2025-01-01",
  periodEnd: "2026-01-01",
  commits: 125,
  pullRequests: 0,
  issues: 0,
  reviews: 0,
  stars: 0,
  repositories: 0,
  uniqueLanguages: 0,
  contributions: 0,
  currentStreak: 0,
  longestStreak: 0,
  followers: 0,
  accountAgeDays: 0,
  forks: 0,
  watchers: 0,
  topRepositoryStars: 0,
  languages: [],
};

const definitions: AchievementDefinition[] = [{
  id: "commits",
  title: "Commit Forge",
  metric: "commits",
  icon: "code",
  accentColor: "#7aa2f7",
  tiers: [
    { name: "Bronze", requirement: 100, rarity: "common", color: "#e0af68" },
    { name: "Silver", requirement: 500, rarity: "rare", color: "#7dcfff" },
  ],
}];

test("unlocks the highest earned tier and calculates progress to the next", () => {
  const [result] = evaluateAchievements(baseStats, definitions);
  assert.equal(result?.unlockedTier?.name, "Bronze");
  assert.equal(result?.nextTier?.name, "Silver");
  assert.equal(result?.progress, 25 / 400);
});

test("streak calculation handles consecutive active days", () => {
  const result = calculateStreaks([
    { date: "2026-12-01", contributionCount: 2 },
    { date: "2026-12-02", contributionCount: 1 },
    { date: "2026-12-03", contributionCount: 1 },
    { date: "2026-12-05", contributionCount: 1 },
  ], new Date("2026-12-05T12:00:00.000Z"));
  assert.deepEqual(result, { currentStreak: 1, longestStreak: 3 });
});
