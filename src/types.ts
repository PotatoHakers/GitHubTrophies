export type TrophyRank = "SECRET" | "SSS" | "SS" | "S" | "AAA" | "AA" | "A" | "B" | "C";

export type MetricKey =
  | "commits"
  | "pullRequests"
  | "issues"
  | "reviews"
  | "stars"
  | "repositories"
  | "uniqueLanguages"
  | "followers"
  | "accountAgeDays"
  | "accountAgeYears"
  | "accountAgeHundredDays"
  | "organizations"
  | "ancientAccount"
  | "joined2020"
  | "ogAccount"
  | "forks"
  | "watchers"
  | "linesAdded"
  | "contributions"
  | "longestStreak"
  | "currentStreak";

export interface LanguageStat {
  name: string;
  bytes: number;
  percentage: number;
}

export interface GithubStats {
  login: string;
  displayName: string;
  generatedAt: string;
  periodStart: string;
  periodEnd: string;
  commits: number;
  pullRequests: number;
  issues: number;
  reviews: number;
  stars: number;
  repositories: number;
  uniqueLanguages: number;
  contributions: number;
  currentStreak: number;
  longestStreak: number;
  followers: number;
  accountAgeDays: number;
  accountAgeYears: number;
  accountAgeHundredDays: number;
  organizations: number;
  ancientAccount: number;
  joined2020: number;
  ogAccount: number;
  forks: number;
  watchers: number;
  linesAdded: number;
  languages: LanguageStat[];
}

export interface AchievementTier {
  name: TrophyRank;
  requirement: number;
  message: string;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  subtitle?: string;
  metric: MetricKey;
  icon: "code" | "pull-request" | "review" | "star" | "globe" | "flame" | "activity" | "repository" | "issue" | "languages" | "streak" | "followers" | "git-fork" | "eye" | "lines-added";
  tiers: AchievementTier[];
  hidden?: boolean;
  base?: boolean;
  special?: "all-super-rank";
}

export interface AchievementState {
  definition: AchievementDefinition;
  value: number;
  unlockedTier: AchievementTier | null;
  nextTier: AchievementTier | null;
  progress: number;
  progressLabel: string;
}
