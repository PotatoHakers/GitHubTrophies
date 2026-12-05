import type { AchievementState, GithubStats } from "../types.js";
import { TOKYO_NIGHT as C } from "../config/theme.js";
import { formatNumber } from "../engine/achievements.js";
import { iconMarkup } from "./icons.js";

const TIER_ORDER = ["Mythic", "Platinum", "Gold", "Silver", "Bronze"];
const GRID_COLUMNS = 6;
const TILE_SIZE = 110;
const TILE_GAP = 12;
const SVG_WIDTH = GRID_COLUMNS * TILE_SIZE + (GRID_COLUMNS - 1) * TILE_GAP;

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function tierColor(state: AchievementState): string {
  if (!state.unlockedTier) return C.muted;
  const tier = state.unlockedTier.name.toLowerCase();
  const colors: Record<string, string> = {
    bronze: "#c18b5d",
    silver: "#a9b1d6",
    gold: C.yellow,
    platinum: C.purple,
    mythic: C.cyan,
  };
  return colors[tier] ?? C.muted;
}

function cardMarkup(state: AchievementState, index: number): string {
  const x = (index % GRID_COLUMNS) * (TILE_SIZE + TILE_GAP);
  const y = Math.floor(index / GRID_COLUMNS) * (TILE_SIZE + TILE_GAP);
  const accent = state.definition.accentColor;
  const levelColor = tierColor(state);
  const icon = iconMarkup(state.definition.icon, accent, levelColor, 70);
  const title = escapeXml(state.definition.title);
  const titleSize = Math.max(7.4, Math.min(11.5, 112 / state.definition.title.length));
  const tierName = state.unlockedTier?.name ?? "Locked";
  const progressLabel = state.nextTier
    ? `${formatNumber(state.value)} / ${formatNumber(state.nextTier.requirement)}`
    : "MAX LEVEL";
  const progressWidth = 80 * state.progress;

  return `
    <g transform="translate(${x} ${y})" data-achievement-card="${state.definition.id}">
      <rect x=".5" y=".5" width="109" height="109" rx="4.5" fill="${C.surface}" fill-opacity=".17" stroke="${C.border}" stroke-opacity=".42"/>
      <g transform="translate(20 12)">${icon}</g>
      <text x="55" y="16" text-anchor="middle" fill="${C.yellow}" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="${titleSize.toFixed(1)}" font-weight="700" textLength="98" lengthAdjust="spacingAndGlyphs">${title}</text>
      <text x="55" y="85" text-anchor="middle" fill="${levelColor}" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="9.2" font-weight="700">${escapeXml(tierName)}</text>
      <text x="55" y="97" text-anchor="middle" fill="${C.textMuted}" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="8.1" font-weight="700">${escapeXml(progressLabel)}</text>
      <rect x="15" y="101" rx="1" width="80" height="3.2" opacity=".28" fill="${accent}"/>
      <rect x="15" y="101" rx="1" width="0" height="3.2" fill="${accent}">
        <animate attributeName="width" from="0" to="${progressWidth.toFixed(2)}" dur="1s" begin="0s" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" fill="freeze"/>
      </rect>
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
  const rows = Math.ceil(achievements.length / GRID_COLUMNS);
  const height = rows * TILE_SIZE + Math.max(0, rows - 1) * TILE_GAP;
  const sorted = sortAchievementsLikeTrophies(achievements);
  const unlocked = achievements.filter((item) => item.unlockedTier).length;
  const cards = sorted.map(cardMarkup).join("\n");
  const headerTitle = escapeXml(`${stats.displayName}'s trophies`);
  const summary = `${unlocked} / ${achievements.length} unlocked`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SVG_WIDTH}" height="${height}" viewBox="0 0 ${SVG_WIDTH} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${headerTitle}</title>
  <desc id="desc">${summary}. Fifteen laurel-framed custom SVG trophies in a compact six-column collection on a Tokyo Night background.</desc>
  <defs>
    <radialGradient id="tokyo-night-glow" cx="50%" cy="0%" r="100%">
      <stop offset="0%" stop-color="#30395f" stop-opacity=".66"/>
      <stop offset="55%" stop-color="${C.background}" stop-opacity=".25"/>
      <stop offset="100%" stop-color="${C.background}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="tokyo-night-corner" cx="100%" cy="100%" r="78%">
      <stop offset="0%" stop-color="${C.purple}" stop-opacity=".12"/>
      <stop offset="100%" stop-color="${C.purple}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${SVG_WIDTH}" height="${height}" fill="${C.background}" data-tokyo-night-background="true"/>
  <rect width="${SVG_WIDTH}" height="${height}" fill="url(#tokyo-night-glow)"/>
  <rect width="${SVG_WIDTH}" height="${height}" fill="url(#tokyo-night-corner)"/>
  <g data-trophy-grid="six-column">
    ${cards}
  </g>
</svg>`;
}
