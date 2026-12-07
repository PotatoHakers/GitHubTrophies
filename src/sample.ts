import type { GithubStats } from "./types.js";

export function createSampleStats(): GithubStats {
  const end = new Date();
  const start = new Date(end.getTime() - 365 * 86_400_000);
  return {
    login: "PotatoHakers",
    displayName: "PotatoHakers",
    generatedAt: end.toISOString(),
    periodStart: start.toISOString().slice(0, 10),
    periodEnd: end.toISOString().slice(0, 10),
    // Values from the linked reference profile, plus realistic values for the three additions.
    commits: 871,
    pullRequests: 100,
    issues: 41,
    reviews: 3,
    stars: 30,
    repositories: 47,
    uniqueLanguages: 13,
    contributions: 1_200,
    currentStreak: 8,
    longestStreak: 21,
    followers: 5,
    accountAgeDays: 1_700,
    accountAgeYears: 4,
    accountAgeHundredDays: 17,
    organizations: 1,
    ancientAccount: 0,
    joined2020: 0,
    ogAccount: 0,
    forks: 18,
    watchers: 68,
    linesAdded: 62_400,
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
