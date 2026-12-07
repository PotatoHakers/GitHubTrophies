import type { GithubStats } from "./types.js";

export function createSampleStats(): GithubStats {
  const end = new Date();
  const start = new Date(end.getTime() - 365 * 86_400_000);
  return {
    login: "sample-user",
    displayName: "PotatoHakers",
    generatedAt: end.toISOString(),
    periodStart: start.toISOString().slice(0, 10),
    periodEnd: end.toISOString().slice(0, 10),
    commits: 871,
    pullRequests: 100,
    issues: 41,
    reviews: 3,
    stars: 30,
    repositories: 47,
    uniqueLanguages: 13,
    contributions: 2_400,
    currentStreak: 20,
    longestStreak: 31,
    followers: 5,
    accountAgeDays: 1_700,
    forks: 18,
    watchers: 68,
    linesAdded: 62_400,
    languages: [
      { name: "CSS", bytes: 35, percentage: 18.32 },
      { name: "Python", bytes: 27, percentage: 15.83 },
      { name: "C#", bytes: 14, percentage: 12.19 },
      { name: "Astro", bytes: 9, percentage: 9.11 },
      { name: "SCSS", bytes: 5, percentage: 7.86 },
      { name: "HTML", bytes: 5, percentage: 6.82 },
      { name: "Java", bytes: 3, percentage: 5.67 },
      { name: "JavaScript", bytes: 2, percentage: 5.19 },
      { name: "TypeScript", bytes: 2, percentage: 4.19 },
      { name: "Go", bytes: 2, percentage: 3.19 },
      { name: "Rust", bytes: 2, percentage: 3.19 },
      { name: "YAML", bytes: 1, percentage: 2.19 },
      { name: "Shell", bytes: 1, percentage: 1.19 },
    ],
  };
}
