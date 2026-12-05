import type { AchievementState, GithubStats } from "../types.js";
import { TOKYO_NIGHT as C, TIER_COLORS } from "../config/theme.js";
import { formatNumber } from "../engine/achievements.js";
import { iconMarkup } from "./icons.js";

const TIER_ORDER = ["Mythic", "Platinum", "Gold", "Silver", "Bronze"];

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function tierColor(state: AchievementState): string {
  if (!state.unlockedTier) return TIER_COLORS.locked;
  return TIER_COLORS[state.unlockedTier.name.toLowerCase() as keyof typeof TIER_COLORS] ?? TIER_COLORS.locked;
}

function cardMarkup(state: AchievementState, index: number): string {
  const cardWidth = 268;
  const cardHeight = 116;
  const x = 32 + (index % 3) * 284;
  const y = 82 + Math.floor(index / 3) * 130;
  const accent = state.definition.accentColor;
  const levelColor = tierColor(state);
  const icon = iconMarkup(state.definition.icon, accent, levelColor, 72);
  const tierName = state.unlockedTier?.name.toUpperCase() ?? "LOCKED";
  const badgeWidth = Math.max(48, tierName.length * 6.2 + 16);
  const progressWidth = 168 * state.progress;
  const progressLabel = state.nextTier
    ? `${formatNumber(state.value)} / ${formatNumber(state.nextTier.requirement)}`
    : "MAX LEVEL";
  const percent = Math.round(state.progress * 100);

  return `
    <g transform="translate(${x} ${y})">
      <rect width="${cardWidth}" height="${cardHeight}" rx="13" fill="${C.surface}" stroke="${C.border}" stroke-width="1"/>
      <rect x="0" y="0" width="3" height="${cardHeight}" rx="1.5" fill="${accent}"/>
      <g transform="translate(1 20)">${icon}</g>
      <text x="80" y="27" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="700">${escapeXml(state.definition.title)}</text>
      <rect x="80" y="38" width="${badgeWidth}" height="17" rx="8.5" fill="${levelColor}" fill-opacity=".16" stroke="${levelColor}" stroke-opacity=".55" stroke-width=".7"/>
      <text x="${80 + badgeWidth / 2}" y="49.5" text-anchor="middle" fill="${levelColor}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8.5" font-weight="700" letter-spacing=".45">${tierName}</text>
      <rect x="80" y="68" width="168" height="5" rx="2.5" fill="${C.border}"/>
      <rect x="80" y="68" width="0" height="5" rx="2.5" fill="${accent}">
        <animate attributeName="width" from="0" to="${progressWidth}" dur="900ms" begin="0s" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" fill="freeze"/>
      </rect>
      <text x="80" y="91" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9.4" font-weight="600">${escapeXml(progressLabel)}</text>
      <text x="264" y="91" text-anchor="end" fill="${accent}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9.4" font-weight="700">${percent}%</text>
    </g>`;
}

export function sortAchievementsLikeTrophies(achievements: AchievementState[]): AchievementState[] {
  return [...achievements].sort((a, b) => {
    const aTier = a.unlockedTier?.name ?? "";
    const bTier = b.unlockedTier?.name ?? "";
    const aRank = aTier ? TIER_ORDER.indexOf(aTier) : TIER_ORDER.length;
    const bRank = bTier ? TIER_ORDER.indexOf(bTier) : TIER_ORDER.length;
    const tierDiff = aRank - bRank;
    if (tierDiff !== 0) return tierDiff;
    if (a.progress !== b.progress) return b.progress - a.progress;
    return a.definition.title.localeCompare(b.definition.title);
  });
}

export function renderTrophiesSvg(stats: GithubStats, achievements: AchievementState[]): string {
  const rows = Math.ceil(achievements.length / 3);
  const height = 82 + rows * 116 + Math.max(0, rows - 1) * 14 + 24;
  const sorted = sortAchievementsLikeTrophies(achievements);
  const unlocked = achievements.filter((item) => item.unlockedTier).length;
  const cards = sorted.map(cardMarkup).join("\n");
  const headerTitle = escapeXml(`${stats.displayName}'s trophies`);
  const summary = `${unlocked} / ${achievements.length} unlocked`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${height}" viewBox="0 0 900 ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${headerTitle}</title>
  <desc id="desc">${summary}. Each trophy has an individual achievement colour and a separate metal marker for its current level.</desc>
  <rect width="900" height="${height}" rx="16" fill="${C.background}"/>
  <text x="32" y="43" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="22" font-weight="700">${headerTitle}</text>
  <text x="868" y="43" text-anchor="end" fill="${C.purple}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="13" font-weight="700">${summary}</text>
  <path d="M32 62H868" stroke="${C.border}" stroke-width="1"/>
  ${cards}
</svg>`;
}
