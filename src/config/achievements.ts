import type { AchievementDefinition } from "../types.js";

/** Eight original rank steps in ascending order. */
const standardTiers = (
  thresholds: [number, number, number, number, number, number, number, number],
  messages: [string, string, string, string, string, string, string, string],
): AchievementDefinition["tiers"] => {
  const names = ["C", "B", "A", "AA", "AAA", "S", "SS", "SSS"];
  return names.map((name, index) => ({
    name,
    requirement: thresholds[index],
    message: messages[index],
  }));
};

/** The three added profile trophies retain their previously chosen six thresholds. */
const extendedTiers = (
  thresholds: [number, number, number, number, number, number],
  messages: [string, string, string, string, string, string],
): AchievementDefinition["tiers"] => {
  const names = ["C", "B", "A", "AA", "S", "SS"];
  return names.map((name, index) => ({
    name,
    requirement: thresholds[index],
    message: messages[index],
  }));
};

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: "multilanguage",
    title: "MultiLanguage",
    metric: "uniqueLanguages",
    hidden: true,
    tiers: [{ name: "SECRET", requirement: 10, message: "Rainbow Lang User" }],
  },
  {
    id: "repositories",
    title: "Repositories",
    metric: "repositories",
    tiers: standardTiers(
      [1, 10, 20, 30, 35, 40, 45, 50],
      ["First Repository", "Middle Repo Creator", "High Repo Creator", "Hyper Repo Creator", "Ultra Repo Creator", "Super Repo Creator", "Deep Repo Creator", "God Repo Creator"],
    ),
  },
  {
    id: "commits",
    title: "Commits",
    metric: "commits",
    tiers: standardTiers(
      [1, 10, 100, 200, 500, 1_000, 2_000, 4_000],
      ["First Commit", "Middle Committer", "High Committer", "Hyper Committer", "Ultra Committer", "Super Committer", "Deep Committer", "God Committer"],
    ),
  },
  {
    id: "pull-request",
    title: "PullRequest",
    metric: "pullRequests",
    tiers: standardTiers(
      [1, 10, 20, 50, 100, 200, 500, 1_000],
      ["First Pull", "Middle Puller", "High Puller", "Hyper Puller", "Ultra Puller", "Super Puller", "Deep Puller", "God Puller"],
    ),
  },
  {
    id: "issues",
    title: "Issues",
    metric: "issues",
    tiers: standardTiers(
      [1, 10, 20, 50, 100, 200, 500, 1_000],
      ["First Issue", "Middle Issuer", "High Issuer", "Hyper Issuer", "Ultra Issuer", "Super Issuer", "Deep Issuer", "God Issuer"],
    ),
  },
  {
    id: "stars",
    title: "Stars",
    metric: "stars",
    tiers: standardTiers(
      [1, 10, 30, 50, 100, 200, 700, 2_000],
      ["First Star", "Middle Star", "You are a Star", "High Star", "Super Star", "Stargazer", "High Stargazer", "Super Stargazer"],
    ),
  },
  {
    id: "experience",
    title: "Experience",
    metric: "accountAgeDays",
    tiers: standardTiers(
      [2, 6, 11, 18, 28, 40, 55, 70],
      ["Newbie", "Junior Dev", "Intermediate Dev", "Experienced Dev", "Expert Dev", "Master Dev", "Grandmaster", "Seasoned Veteran"],
    ),
  },
  {
    id: "reviews",
    title: "Reviews",
    metric: "reviews",
    tiers: standardTiers(
      [1, 3, 8, 20, 30, 45, 57, 70],
      ["New Reviewer", "Intermediate Reviewer", "Active Reviewer", "Hyper Reviewer", "Ultra Reviewer", "Super Reviewer", "Deep Reviewer", "God Reviewer"],
    ),
  },
  {
    id: "followers",
    title: "Followers",
    metric: "followers",
    tiers: standardTiers(
      [1, 10, 20, 50, 100, 200, 400, 1_000],
      ["First Friend", "Many Friends", "Dynamic User", "Active User", "Famous User", "Hyper Celebrity", "Ultra Celebrity", "Super Celebrity"],
    ),
  },
  {
    id: "fork-magnet",
    title: "Forks",
    metric: "forks",
    tiers: extendedTiers(
      [1, 5, 15, 30, 75, 150],
      ["First Fork", "Forker", "Fork Collector", "Fork Enthusiast", "Fork Master", "Super Forker"],
    ),
  },
  {
    id: "watch-tower",
    title: "Watchers",
    metric: "watchers",
    tiers: standardTiers(
      [1, 5, 15, 30, 75, 150, 300, 600],
      ["First Watcher", "Watchful", "Community Watch", "Watch Magnet", "Watch Leader", "Super Watcher", "Watch Celebrity", "Watch Legend"],
    ),
  },
  {
    id: "lines-added",
    title: "Lines Added",
    metric: "linesAdded",
    tiers: extendedTiers(
      [50_000, 200_000, 500_000, 1_000_000, 5_000_000, 10_000_000],
      ["First Lines", "Code Writer", "Active Coder", "Code Builder", "Master Coder", "Code Legend"],
    ),
  },
];
