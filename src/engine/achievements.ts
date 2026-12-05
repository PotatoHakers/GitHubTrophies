import type { AchievementDefinition, AchievementState, GithubStats, MetricKey } from "../types.js";

function metricValue(stats: GithubStats, key: MetricKey): number {
  return stats[key];
}

export function evaluateAchievements(
  stats: GithubStats,
  definitions: AchievementDefinition[],
): AchievementState[] {
  return definitions.map((definition) => {
    const value = metricValue(stats, definition.metric);
    const unlockedTier = [...definition.tiers].reverse().find((tier) => value >= tier.requirement) ?? null;
    const nextTier = definition.tiers.find((tier) => value < tier.requirement) ?? null;
    const progressStart = unlockedTier?.requirement ?? 0;
    const progressEnd = nextTier?.requirement ?? progressStart;
    const progress = nextTier
      ? Math.max(0, Math.min(1, (value - progressStart) / Math.max(1, progressEnd - progressStart)))
      : 1;
    const progressLabel = nextTier
      ? `${formatNumber(value)} / ${formatNumber(nextTier.requirement)}`
      : `${formatNumber(value)} · MAX LEVEL`;

    return { definition, value, unlockedTier, nextTier, progress, progressLabel };
  });
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}
