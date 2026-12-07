import type { AchievementDefinition, AchievementState, AchievementTier, GithubStats, MetricKey, TrophyRank } from "../types.js";

export const RANK_ORDER: TrophyRank[] = ["SECRET", "SSS", "SS", "S", "AAA", "AA", "A", "B", "C"];

function metricValue(stats: GithubStats, key: MetricKey): number {
  return stats[key];
}

function evaluateOne(
  definition: AchievementDefinition,
  stats: GithubStats,
  allBaseSuperRank: boolean,
): AchievementState {
  const value = definition.special === "all-super-rank"
    ? Number(allBaseSuperRank)
    : metricValue(stats, definition.metric);

  const unlockedTier = [...definition.tiers].reverse().find((tier) => value >= tier.requirement) ?? null;
  let nextTier: AchievementTier | null = null;
  let progress = 0;

  if (unlockedTier) {
    const currentRankIndex = RANK_ORDER.indexOf(unlockedTier.name);
    const nextRankName = RANK_ORDER[currentRankIndex - 1];
    nextTier = definition.tiers.find((tier) => tier.name === nextRankName) ?? null;

    if (!nextTier || unlockedTier.name === "SECRET" || unlockedTier.name === "SSS") {
      progress = 1;
    } else {
      const range = nextTier.requirement - unlockedTier.requirement;
      progress = range <= 0 ? 1 : Math.max(0, Math.min(1, (value - unlockedTier.requirement) / range));
    }
  }

  const progressLabel = nextTier
    ? `${value} / ${nextTier.requirement}`
    : `${value} · MAX LEVEL`;

  return { definition, value, unlockedTier, nextTier, progress, progressLabel };
}

export function evaluateAchievements(
  stats: GithubStats,
  definitions: AchievementDefinition[],
): AchievementState[] {
  // The original AllSuperRank secret is based on the seven original base trophies,
  // not on secret achievements or the three additional metrics.
  const baseDefinitions = definitions.filter((definition) => definition.base);
  const baseStates = baseDefinitions.map((definition) => evaluateOne(definition, stats, false));
  const allBaseSuperRank = baseStates.length === 7
    && baseStates.every((state) => state.unlockedTier?.name.startsWith("S") === true);

  return definitions.map((definition) => evaluateOne(definition, stats, allBaseSuperRank));
}

export function formatTrophyScore(value: number): string {
  const absolute = Math.abs(value);
  if (absolute < 1) return "0pt";
  if (absolute > 999) {
    const sign = value < 0 ? "-" : "";
    return `${sign}${(absolute / 1000).toFixed(1)}kpt`;
  }
  return `${Math.trunc(value)}pt`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}
