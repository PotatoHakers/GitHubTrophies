import test from "node:test";
import assert from "node:assert/strict";
import { abridgeScore, evaluateAchievements } from "./achievements.js";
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
  accountAgeDays: 1_460,
  forks: 0,
  watchers: 0,
  linesAdded: 0,
  languages: [],
};

const definitions: AchievementDefinition[] = [{
  id: "commits",
  title: "Commits",
  metric: "commits",
  tiers: [
    { name: "C", requirement: 100, message: "First Commit" },
    { name: "B", requirement: 500, message: "Middle Committer" },
  ],
}];

test("unlocks the highest earned rank and calculates progress to the next", () => {
  const [result] = evaluateAchievements(baseStats, definitions);
  assert.equal(result?.unlockedTier?.name, "C");
  assert.equal(result?.nextTier?.name, "B");
  assert.equal(result?.progress, 25 / 400);
  assert.equal(result?.unlockedTier?.message, "First Commit");
});

test("keeps progress empty before the first rank and full at maximum rank", () => {
  const [locked] = evaluateAchievements({ ...baseStats, commits: 50 }, definitions);
  const [maxed] = evaluateAchievements({ ...baseStats, commits: 500 }, definitions);
  assert.equal(locked?.progress, 0);
  assert.equal(maxed?.progress, 1);
});

test("formats score labels like the reference trophy", () => {
  assert.equal(abridgeScore(0), "0pt");
  assert.equal(abridgeScore(13), "13pt");
  assert.equal(abridgeScore(1_000), "1.0kpt");
  assert.equal(abridgeScore(62_400), "62.4kpt");
});

test("experience is evaluated in 100-day units", () => {
  const [experience] = evaluateAchievements(baseStats, [{
    id: "experience",
    title: "Experience",
    metric: "accountAgeDays",
    tiers: [
      { name: "C", requirement: 2, message: "Newbie" },
      { name: "A", requirement: 11, message: "Intermediate Dev" },
      { name: "AA", requirement: 18, message: "Experienced Dev" },
    ],
  }]);
  assert.equal(experience?.value, 14);
  assert.equal(experience?.unlockedTier?.name, "A");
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
