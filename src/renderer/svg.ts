import type { AchievementState, GithubStats } from "../types.js";
import { TOKYO_NIGHT as C } from "../config/theme.js";
import { formatNumber } from "../engine/achievements.js";
import { iconMarkup } from "./icons.js";

const GRID_COLUMNS = 6;
const RANK_ORDER: Record<string, number> = {
  "S+": 6,
  Mythic: 5,
  Platinum: 4,
  Gold: 3,
  Silver: 2,
  Bronze: 1,
};

export function sortAchievementsByRank(achievements: AchievementState[]): AchievementState[] {
  return [...achievements].sort((a, b) => {
    const aRank = a.unlockedTier ? RANK_ORDER[a.unlockedTier.name] ?? 0 : 0;
    const bRank = b.unlockedTier ? RANK_ORDER[b.unlockedTier.name] ?? 0 : 0;
    if (aRank !== bRank) return bRank - aRank;
    if (a.progress !== b.progress) return b.progress - a.progress;
    return a.definition.title.localeCompare(b.definition.title);
  });
}
const TILE_WIDTH = 108;
const TILE_HEIGHT = 136;
const COLUMN_GAP = 10;
const ROW_GAP = 8;
const LEFT_MARGIN = 8;
const TOP_MARGIN = 44;
const SVG_WIDTH = 720;
const SVG_HEIGHT = TOP_MARGIN + TILE_HEIGHT * 2 + ROW_GAP + 10;

const RANK_LETTERS: Record<string, string> = {
  "S+": "S+",
  Mythic: "S",
  Platinum: "A",
  Gold: "B",
  Silver: "C",
  Bronze: "D",
};

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function tierColor(state: AchievementState): string {
  if (!state.unlockedTier) return C.muted;
  return state.unlockedTier.color;
}

function rankLetter(state: AchievementState): string {
  return state.unlockedTier ? RANK_LETTERS[state.unlockedTier.name] ?? "?" : "-";
}

function cardMarkup(state: AchievementState, index: number): string {
  const x = LEFT_MARGIN + (index % GRID_COLUMNS) * (TILE_WIDTH + COLUMN_GAP);
  const y = TOP_MARGIN + Math.floor(index / GRID_COLUMNS) * (TILE_HEIGHT + ROW_GAP);
  const accent = state.definition.accentColor;
  const levelColor = tierColor(state);
  const icon = iconMarkup(state.definition.icon, accent, levelColor, 68, rankLetter(state));
  const title = escapeXml(state.definition.title);
  const subtitle = escapeXml(state.definition.subtitle ?? "");
  const value = `${formatNumber(state.value)} ${state.definition.valueSuffix ?? ""}`.trim();
  const progressWidth = 78 * state.progress;
  const titleSize = Math.max(7.2, Math.min(9.5, 96 / Math.max(1, state.definition.title.length * 0.56)));
  const subtitleSize = Math.max(6.4, Math.min(8.2, 98 / Math.max(1, subtitle.length * 0.55)));
  const valueSize = Math.max(6.7, Math.min(7.8, 98 / Math.max(1, value.length * 0.58)));
  const delay = index * 55;

  return `
    <g transform="translate(${x} ${y})" data-trophy-card="${state.definition.id}">
      <title>${title} — ${subtitle} — ${escapeXml(value)}</title>
      <rect width="${TILE_WIDTH}" height="${TILE_HEIGHT}" rx="9" fill="${C.surfaceRaised}" fill-opacity=".68" stroke="${C.border}" stroke-width=".9"/>
      <rect x="10" y="1" width="88" height="1.6" rx=".8" fill="${levelColor}" opacity=".78"/>
      <text x="54" y="15.5" text-anchor="middle" fill="${C.blue}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="${titleSize.toFixed(1)}" font-weight="800">${title}</text>
      <g transform="translate(20 19)">${icon}</g>
      <text x="54" y="105.5" text-anchor="middle" fill="${C.teal}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="${subtitleSize.toFixed(1)}" font-weight="700">${subtitle}</text>
      <text x="54" y="117.5" text-anchor="middle" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="${valueSize.toFixed(1)}" font-weight="700">${escapeXml(value)}</text>
      <rect x="15" y="126" width="78" height="3.6" rx="1.8" fill="${C.border}"/>
      <rect x="15" y="126" width="0" height="3.6" rx="1.8" fill="${levelColor}">
        <animate attributeName="width" from="0" to="${progressWidth.toFixed(2)}" dur="900ms" begin="${delay}ms" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" fill="freeze"/>
      </rect>
    </g>`;
}

export function renderTrophiesSvg(stats: GithubStats, achievements: AchievementState[]): string {
  const unlocked = achievements.filter((item) => item.unlockedTier).length;
  const sortedAchievements = sortAchievementsByRank(achievements);
  const cards = sortedAchievements.map(cardMarkup).join("\n");
  const summary = `${unlocked} / ${achievements.length} unlocked`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SVG_WIDTH}" height="${SVG_HEIGHT}" viewBox="0 0 ${SVG_WIDTH} ${SVG_HEIGHT}" role="img" aria-labelledby="title desc">
  <title id="title">GitHub Trophies for ${escapeXml(stats.displayName)}</title>
  <desc id="desc">${summary}. Twelve laurel-wreathed trophy illustrations, ranked automatically from S+ down to locked, in a six-column Tokyo Night collection.</desc>
  <defs>
    <linearGradient id="header-rule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.blue}"/>
      <stop offset=".5" stop-color="${C.purple}"/>
      <stop offset="1" stop-color="${C.cyan}"/>
    </linearGradient>
    <radialGradient id="night-glow" cx="48%" cy="0%" r="95%">
      <stop offset="0" stop-color="#24283b" stop-opacity=".9"/>
      <stop offset="1" stop-color="${C.background}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${SVG_WIDTH}" height="${SVG_HEIGHT}" rx="14" fill="${C.background}" data-tokyo-night-background="true"/>
  <rect width="${SVG_WIDTH}" height="${SVG_HEIGHT}" rx="14" fill="url(#night-glow)"/>
  <text x="22" y="25" fill="${C.blue}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="15" font-weight="800">GitHub Trophies</text>
  <text x="698" y="24.5" text-anchor="end" fill="${C.teal}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8.5" font-weight="800" letter-spacing=".35">${summary.toUpperCase()}</text>
  <path d="M20 36H700" stroke="${C.border}" stroke-width="1"/>
  <path d="M20 36H202" stroke="url(#header-rule)" stroke-width="1.8" stroke-linecap="round"/>
  <g data-trophy-grid="six-column">
    ${cards}
  </g>
</svg>`;
}
