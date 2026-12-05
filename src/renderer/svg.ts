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
    <g transform="translate(${x} ${y})" data-achievement-card="${state.definition.id}">
      <rect width="${cardWidth}" height="${cardHeight}" rx="13" fill="${C.surface}" stroke="${C.border}" stroke-width="1"/>
      <rect x="0" y="0" width="3" height="${cardHeight}" rx="1.5" fill="${accent}"/>
      <path d="M14 1H254" stroke="#ffffff" stroke-opacity=".035"/>
      <g transform="translate(1 20)">${icon}</g>
      <text x="80" y="27" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="700">${escapeXml(state.definition.title)}</text>
      <rect x="80" y="38" width="${badgeWidth}" height="17" rx="8.5" fill="${levelColor}" fill-opacity=".16" stroke="${levelColor}" stroke-opacity=".55" stroke-width=".7"/>
      <text x="${80 + badgeWidth / 2}" y="49.5" text-anchor="middle" fill="${levelColor}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8.5" font-weight="700" letter-spacing=".45">${tierName}</text>
      <rect x="80" y="68" width="168" height="5" rx="2.5" fill="${C.border}"/>
      <rect x="80" y="68" width="0" height="5" rx="2.5" fill="${accent}">
        <animate attributeName="width" from="0" to="${progressWidth.toFixed(2)}" dur="900ms" begin="0s" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" fill="freeze"/>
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
  <desc id="desc">${summary}. Fifteen custom SVG trophies with individual achievement colours and independent rank jewels.</desc>
  <defs>
    <radialGradient id="tokyo-night-glow" cx="50%" cy="0%" r="95%">
      <stop offset="0%" stop-color="#30395f" stop-opacity=".72"/>
      <stop offset="58%" stop-color="${C.background}" stop-opacity=".24"/>
      <stop offset="100%" stop-color="${C.background}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="tokyo-night-corner" cx="100%" cy="0%" r="80%">
      <stop offset="0%" stop-color="${C.purple}" stop-opacity=".12"/>
      <stop offset="100%" stop-color="${C.purple}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tokyo-header-rule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${C.blue}" stop-opacity=".9"/>
      <stop offset="50%" stop-color="${C.purple}" stop-opacity=".9"/>
      <stop offset="100%" stop-color="${C.cyan}" stop-opacity=".9"/>
    </linearGradient>
  </defs>
  <rect width="900" height="${height}" rx="16" fill="${C.background}" data-tokyo-night-background="true"/>
  <rect width="900" height="${height}" rx="16" fill="url(#tokyo-night-glow)"/>
  <rect width="900" height="${height}" rx="16" fill="url(#tokyo-night-corner)"/>
  <path d="M0 0H900V${height}H0Z" fill="none" stroke="#565f89" stroke-opacity=".12"/>
  <text x="32" y="43" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="22" font-weight="700">${headerTitle}</text>
  <text x="868" y="43" text-anchor="end" fill="${C.cyan}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="13" font-weight="700">${summary}</text>
  <text x="32" y="59" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8" font-weight="700" letter-spacing="2">TOKYO NIGHT  /  TROPHY COLLECTION</text>
  <path d="M32 68H868" stroke="${C.border}" stroke-width="1"/>
  <path d="M32 68H280" stroke="url(#tokyo-header-rule)" stroke-width="1.7" stroke-linecap="round"/>
  ${cards}
</svg>`;
}
