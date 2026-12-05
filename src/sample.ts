import type { GithubStats } from "./types.js";

export function createSampleStats(): GithubStats {
  const end = new Date();
  const start = new Date(end.getTime() - 365 * 86_400_000);
  return {
    login: "sample-user",
    displayName: "Gerzha Alexander",
    generatedAt: end.toISOString(),
    periodStart: start.toISOString().slice(0, 10),
    periodEnd: end.toISOString().slice(0, 10),
    commits: 1_250,
    pullRequests: 84,
    issues: 36,
    reviews: 24,
    stars: 96,
    repositories: 24,
    uniqueLanguages: 8,
    contributions: 2_400,
    currentStreak: 20,
    longestStreak: 31,
    followers: 42,
    accountAgeDays: 1_460,
    forks: 18,
    watchers: 68,
    topRepositoryStars: 42,
    languages: [
      { name: "CSS", bytes: 35, percentage: 35.32 },
      { name: "Python", bytes: 27, percentage: 26.83 },
      { name: "C#", bytes: 14, percentage: 14.19 },
      { name: "Astro", bytes: 9, percentage: 9.11 },
      { name: "SCSS", bytes: 5, percentage: 4.86 },
      { name: "HTML", bytes: 5, percentage: 4.82 },
      { name: "Java", bytes: 3, percentage: 2.67 },
      { name: "JavaScript", bytes: 2, percentage: 2.19 },
    ],
  };
}
