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
  accountAgeYears: 0,
  accountAgeHundredDays: 0,
  organizations: 0,
  ancientAccount: 0,
  joined2020: 0,
  ogAccount: 0,
  forks: 0,
  watchers: 0,
  linesAdded: 0,
  languages: [],
};

const definitions: AchievementDefinition[] = [{
  id: "commits",
  title: "Commits",
  metric: "commits",
  icon: "code",
  base: true,
  tiers: [
    { name: "C", requirement: 1, message: "First Commit" },
    { name: "B", requirement: 10, message: "Middle Committer" },
    { name: "A", requirement: 100, message: "High Committer" },
    { name: "AA", requirement: 200, message: "Hyper Committer" },
  ],
}];

test("uses the source rank ladder and calculates progress to the next rank", () => {
  const [result] = evaluateAchievements(baseStats, definitions);
  assert.ok(result);
  assert.equal(result.unlockedTier?.name, "A");
  assert.equal(result.unlockedTier?.message, "High Committer");
  assert.equal(result.nextTier?.name, "AA");
  assert.equal(result.progress, 0.25);
});

test("keeps achievements locked before their first threshold", () => {
  const [result] = evaluateAchievements({ ...baseStats, commits: 0 }, definitions);
  assert.ok(result);
  assert.equal(result.unlockedTier, null);
  assert.equal(result.progress, 0);
});

test("calculates the AllSuperRank secret from the seven original base trophies only", () => {
  const superRankTiers = [
    { name: "C" as const, requirement: 1, message: "C" },
    { name: "B" as const, requirement: 10, message: "B" },
    { name: "A" as const, requirement: 20, message: "A" },
    { name: "AA" as const, requirement: 30, message: "AA" },
    { name: "AAA" as const, requirement: 40, message: "AAA" },
    { name: "S" as const, requirement: 50, message: "S" },
    { name: "SS" as const, requirement: 60, message: "SS" },
    { name: "SSS" as const, requirement: 70, message: "SSS" },
  ];
  const base = ([
    "stars", "commits", "followers", "issues", "pull-request", "repositories", "reviews",
  ] as const).map((id) => ({
    ...definitions[0]!,
    id,
    metric: id === "pull-request" ? "pullRequests" as const
      : id === "repositories" ? "repositories" as const
      : id as "stars" | "commits" | "followers" | "issues" | "reviews",
    tiers: superRankTiers,
  }));
  const all = [...base, {
    id: "all-super-rank",
    title: "AllSuperRank",
    metric: "commits" as const,
    icon: "flame" as const,
    hidden: true,
    special: "all-super-rank" as const,
    tiers: [{ name: "SECRET" as const, requirement: 1, message: "S Rank Hacker" }],
  }];
  const stats = {
    ...baseStats,
    stars: 1000,
    commits: 4000,
    followers: 1000,
    issues: 1000,
    pullRequests: 1000,
    repositories: 50,
    reviews: 70,
  };
  const secret = evaluateAchievements(stats, all).find((state) => state.definition.id === "all-super-rank");
  assert.ok(secret);
  assert.equal(secret.unlockedTier?.name, "SECRET");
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
