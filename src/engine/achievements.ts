import type { AchievementDefinition, AchievementState, GithubStats, MetricKey } from "../types.js";

function metricValue(stats: GithubStats, key: MetricKey): number {
  // The reference generator measures experience in 100-day units (shown as pt).
  return key === "accountAgeDays" ? Math.floor(stats.accountAgeDays / 100) : stats[key];
}

export function evaluateAchievements(
  stats: GithubStats,
  definitions: AchievementDefinition[],
): AchievementState[] {
  return definitions.map((definition) => {
    const value = metricValue(stats, definition.metric);
    const unlockedTier = [...definition.tiers].reverse().find((tier) => value >= tier.requirement) ?? null;
    const nextTier = definition.tiers.find((tier) => value < tier.requirement) ?? null;

    // The reference bar starts at zero only after the first rank is unlocked.
    // It then measures progress from the current threshold to the next one.
    const progress = unlockedTier
      ? nextTier
        ? Math.max(0, Math.min(1, (value - unlockedTier.requirement) / Math.max(1, nextTier.requirement - unlockedTier.requirement)))
        : 1
      : 0;
    const progressLabel = nextTier
      ? formatNumber(value) + " / " + formatNumber(nextTier.requirement)
      : formatNumber(value) + " · MAX LEVEL";

    return { definition, value, unlockedTier, nextTier, progress, progressLabel };
  });
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

/** Matches the reference trophy's compact score label. */
export function abridgeScore(score: number): string {
  const absolute = Math.abs(score);
  if (absolute < 1) return "0pt";
  if (absolute > 999) {
    const sign = score < 0 ? -1 : 1;
    return (sign * absolute / 1_000).toFixed(1) + "kpt";
  }
  return Math.trunc(score) + "pt";
}
