import type { AchievementDefinition, AchievementTier, TrophyRank } from "../types.js";

type Thresholds = [number, number, number, number, number, number, number, number];
type Messages = [string, string, string, string, string, string, string, string];

function ranks(requirements: Thresholds, messages: Messages): AchievementTier[] {
  const names: TrophyRank[] = ["C", "B", "A", "AA", "AAA", "S", "SS", "SSS"];
  return names.map((name, index) => ({
    name,
    requirement: requirements[index]!,
    message: messages[index]!,
  }));
}

function secret(message: string, requirement = 1): AchievementTier[] {
  return [{ name: "SECRET", requirement, message }];
}

export const ACHIEVEMENTS: AchievementDefinition[] = [
  // The seven original public trophies. Their rank thresholds and messages
  // mirror the source generator's trophy_types.go.
  {
    id: "stars",
    title: "Stars",
    metric: "stars",
    icon: "star",
    base: true,
    tiers: ranks(
      [1, 10, 30, 50, 100, 200, 700, 2000],
      ["First Star", "Middle Star", "You are a Star", "High Star", "Super Star", "Stargazer", "High Stargazer", "Super Stargazer"],
    ),
  },
  {
    id: "commits",
    title: "Commits",
    metric: "commits",
    icon: "code",
    base: true,
    tiers: ranks(
      [1, 10, 100, 200, 500, 1000, 2000, 4000],
      ["First Commit", "Middle Committer", "High Committer", "Hyper Committer", "Ultra Committer", "Super Committer", "Deep Committer", "God Committer"],
    ),
  },
  {
    id: "followers",
    title: "Followers",
    metric: "followers",
    icon: "followers",
    base: true,
    tiers: ranks(
      [1, 10, 20, 50, 100, 200, 400, 1000],
      ["First Friend", "Many Friends", "Dynamic User", "Active User", "Famous User", "Hyper Celebrity", "Ultra Celebrity", "Super Celebrity"],
    ),
  },
  {
    id: "issues",
    title: "Issues",
    metric: "issues",
    icon: "issue",
    base: true,
    tiers: ranks(
      [1, 10, 20, 50, 100, 200, 500, 1000],
      ["First Issue", "Middle Issuer", "High Issuer", "Hyper Issuer", "Ultra Issuer", "Super Issuer", "Deep Issuer", "God Issuer"],
    ),
  },
  {
    id: "pull-request",
    title: "PullRequest",
    metric: "pullRequests",
    icon: "pull-request",
    base: true,
    tiers: ranks(
      [1, 10, 20, 50, 100, 200, 500, 1000],
      ["First Pull", "Middle Puller", "High Puller", "Hyper Puller", "Ultra Puller", "Super Puller", "Deep Puller", "God Puller"],
    ),
  },
  {
    id: "repositories",
    title: "Repositories",
    metric: "repositories",
    icon: "repository",
    base: true,
    tiers: ranks(
      [1, 10, 20, 30, 35, 40, 45, 50],
      ["First Repository", "Middle Repo Creator", "High Repo Creator", "Hyper Repo Creator", "Ultra Repo Creator", "Super Repo Creator", "Deep Repo Creator", "God Repo Creator"],
    ),
  },
  {
    id: "reviews",
    title: "Reviews",
    metric: "reviews",
    icon: "review",
    base: true,
    tiers: ranks(
      [1, 3, 8, 20, 30, 45, 57, 70],
      ["New Reviewer", "Intermediate Reviewer", "Active Reviewer", "Hyper Reviewer", "Ultra Reviewer", "Super Reviewer", "Deep Reviewer", "God Reviewer"],
    ),
  },

  // Three added trophies extend the original collection.
  {
    id: "fork-magnet",
    title: "Forks",
    metric: "forks",
    icon: "git-fork",
    tiers: ranks(
      [1, 10, 30, 50, 100, 200, 700, 2000],
      ["First Fork", "Fork Collector", "Fork Magnet", "Fork Enthusiast", "Fork Master", "Super Forker", "Fork Legend", "God Forker"],
    ),
  },
  {
    id: "watch-tower",
    title: "Watchers",
    metric: "watchers",
    icon: "eye",
    tiers: ranks(
      [1, 10, 20, 50, 100, 200, 400, 1000],
      ["First Watcher", "Watched by Few", "People Are Watching", "Popular Project", "Super Popular", "Watch Star", "Celebrity Watcher", "Global Watcher"],
    ),
  },
  {
    id: "lines-added",
    title: "Lines Added",
    metric: "linesAdded",
    icon: "lines-added",
    tiers: ranks(
      [50_000, 200_000, 500_000, 1_000_000, 5_000_000, 10_000_000, 20_000_000, 50_000_000],
      ["First Lines", "Line Writer", "Code Writer", "Prolific Coder", "Code Machine", "Master Coder", "Code Legend", "Code Titan"],
    ),
  },

  // Secret trophies are omitted until their condition is met.
  {
    id: "all-super-rank",
    title: "AllSuperRank",
    metric: "commits",
    icon: "flame",
    hidden: true,
    special: "all-super-rank",
    tiers: secret("S Rank Hacker"),
  },
  {
    id: "multilanguage",
    title: "MultiLanguage",
    metric: "uniqueLanguages",
    icon: "globe",
    hidden: true,
    tiers: secret("Rainbow Lang User", 10),
  },
  {
    id: "long-time-user",
    title: "LongTimeUser",
    metric: "accountAgeYears",
    icon: "activity",
    hidden: true,
    tiers: secret("Village Elder", 10),
  },
  {
    id: "ancient-user",
    title: "AncientUser",
    metric: "ancientAccount",
    icon: "activity",
    hidden: true,
    tiers: secret("Ancient User"),
  },
  {
    id: "og-user",
    title: "OGUser",
    metric: "ogAccount",
    icon: "activity",
    hidden: true,
    tiers: secret("OG User"),
  },
  {
    id: "joined-2020",
    title: "Joined2020",
    metric: "joined2020",
    icon: "activity",
    hidden: true,
    tiers: secret("Everything started..."),
  },
  {
    id: "organizations",
    title: "Organizations",
    metric: "organizations",
    icon: "repository",
    hidden: true,
    tiers: secret("Jack of all Trades", 3),
  },

  // Experience is visible for every profile and uses the source's 100-day score.
  {
    id: "experience",
    title: "Experience",
    metric: "accountAgeHundredDays",
    icon: "languages",
    tiers: ranks(
      [2, 6, 11, 18, 28, 40, 55, 70],
      ["Newbie", "Junior Dev", "Intermediate Dev", "Experienced Dev", "Expert Dev", "Master Dev", "Grandmaster", "Seasoned Veteran"],
    ),
  },
];
