import type { AchievementState, GithubStats, MetricKey } from "../types.js";
import { TOKYO_NIGHT as C, TIER_COLORS } from "../config/theme.js";
import { formatNumber } from "../engine/achievements.js";
import { iconMarkup } from "./icons.js";

const METRIC_UNITS: Record<MetricKey, string> = {
  uniqueLanguages: "languages",
  repositories: "repos",
  commits: "commits",
  pullRequests: "PRs",
  issues: "issues",
  stars: "stars",
  accountAgeDays: "days",
  followers: "followers",
  reviews: "reviews",
  contributions: "contributions",
  currentStreak: "days",
  longestStreak: "days",
};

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
  const icon = iconMarkup(state.definition.icon, accent, levelColor, 88);
  const tierName = state.unlockedTier?.name.toUpperCase() ?? "LOCKED";
  const badgeWidth = Math.max(47, tierName.length * 5.8 + 14);
  const titleSize = state.definition.title.length > 16 ? 10.7 : state.definition.title.length > 12 ? 11.5 : 12.5;
  const subtitle = state.definition.subtitle ?? "";
  const metric = `${formatNumber(state.value)} ${METRIC_UNITS[state.definition.metric]}`;
  const nextLabel = state.nextTier ? `${formatNumber(state.nextTier.requirement)} to ${state.nextTier.name}` : "MAX LEVEL";
  const progressWidth = 150 * state.progress;
  const percent = Math.round(state.progress * 100);
  const delay = index * 65;

  return `
    <g transform="translate(${x} ${y})" data-trophy-card="${state.definition.id}">
      <rect width="${cardWidth}" height="${cardHeight}" rx="12" fill="${C.surface}" stroke="${C.border}" stroke-width="1"/>
      <rect width="3" height="${cardHeight}" rx="1.5" fill="${accent}"/>
      <path d="M14 1H254" stroke="#ffffff" stroke-opacity=".035"/>
      <g transform="translate(5 12)">${icon}</g>
      <text x="100" y="24" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="${titleSize}" font-weight="700">${escapeXml(state.definition.title)}</text>
      <text x="100" y="40" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8.8" font-weight="600" letter-spacing=".15">${escapeXml(subtitle)}</text>
      <rect x="100" y="48" width="${badgeWidth}" height="15" rx="7.5" fill="${levelColor}" fill-opacity=".16" stroke="${levelColor}" stroke-opacity=".62" stroke-width=".75"/>
      <text x="${100 + badgeWidth / 2}" y="58.4" text-anchor="middle" fill="${levelColor}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="7.9" font-weight="800" letter-spacing=".55">${tierName}</text>
      <text x="100" y="77" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9.3" font-weight="700">${metric}</text>
      <rect x="100" y="85" width="150" height="5.5" rx="2.75" fill="${C.border}"/>
      <rect x="100" y="85" width="0" height="5.5" rx="2.75" fill="${accent}">
        <animate attributeName="width" from="0" to="${progressWidth.toFixed(2)}" dur="950ms" begin="${delay}ms" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" fill="freeze"/>
      </rect>
      <text x="100" y="104" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8.2" font-weight="600">${nextLabel}</text>
      <text x="250" y="104" text-anchor="end" fill="${accent}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8.6" font-weight="800">${percent}%</text>
    </g>`;
}

export function renderTrophiesSvg(stats: GithubStats, achievements: AchievementState[]): string {
  const rows = Math.ceil(achievements.length / 3);
  const height = 82 + rows * 116 + Math.max(0, rows - 1) * 14 + 24;
  const unlocked = achievements.filter((item) => item.unlockedTier).length;
  const cards = achievements.map(cardMarkup).join("\n");
  const headerTitle = escapeXml(`${stats.displayName}'s trophies`);
  const summary = `${unlocked} / ${achievements.length} unlocked`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${height}" viewBox="0 0 900 ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${headerTitle}</title>
  <desc id="desc">${summary}. Twelve custom vector trophy illustrations on a Tokyo Night background, each with its own achievement glyph and animated progress bar.</desc>
  <defs>
    <radialGradient id="night-glow" cx="52%" cy="0%" r="90%">
      <stop offset="0%" stop-color="#24283b" stop-opacity=".95"/>
      <stop offset="65%" stop-color="${C.background}" stop-opacity=".55"/>
      <stop offset="100%" stop-color="${C.background}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="header-accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.blue}" stop-opacity=".8"/>
      <stop offset=".5" stop-color="${C.purple}" stop-opacity=".8"/>
      <stop offset="1" stop-color="${C.cyan}" stop-opacity=".8"/>
    </linearGradient>
  </defs>
  <rect width="900" height="${height}" rx="18" fill="${C.background}" data-tokyo-night-background="true"/>
  <rect width="900" height="${height}" rx="18" fill="url(#night-glow)"/>
  <circle cx="790" cy="28" r="190" fill="${C.purple}" fill-opacity=".025"/>
  <circle cx="85" cy="565" r="220" fill="${C.blue}" fill-opacity=".022"/>
  <text x="32" y="38" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="21" font-weight="800">${headerTitle}</text>
  <text x="868" y="37" text-anchor="end" fill="${C.cyan}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="12" font-weight="800" letter-spacing=".7">${summary.toUpperCase()}</text>
  <text x="32" y="58" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8.5" font-weight="700" letter-spacing="2.2">TOKYO NIGHT  /  ACHIEVEMENT COLLECTION</text>
  <path d="M32 68H868" stroke="${C.border}" stroke-width="1"/>
  <path d="M32 68H280" stroke="url(#header-accent)" stroke-width="1.6" stroke-linecap="round"/>
  ${cards}
</svg>`;
}
