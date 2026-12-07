export type MetricKey =
  | "commits"
  | "pullRequests"
  | "issues"
  | "reviews"
  | "stars"
  | "repositories"
  | "uniqueLanguages"
  | "longestStreak"
  | "currentStreak"
  | "contributions"
  | "followers"
  | "accountAgeDays"
  | "forks"
  | "watchers"
  | "linesAdded";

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
  forks: number;
  watchers: number;
  linesAdded: number;
  languages: LanguageStat[];
}

export interface AchievementTier {
  name: string;
  requirement: number;
  message: string;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  metric: MetricKey;
  hidden?: boolean;
  tiers: AchievementTier[];
}

export interface AchievementState {
  definition: AchievementDefinition;
  value: number;
  unlockedTier: AchievementTier | null;
  nextTier: AchievementTier | null;
  progress: number;
  progressLabel: string;
}
