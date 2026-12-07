import type { AchievementState, GithubStats, TrophyRank } from "../types.js";
import { TROPHY_THEME as T } from "../config/theme.js";
import { evaluateAchievements, formatTrophyScore } from "../engine/achievements.js";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { iconMarkup } from "./icons.js";

const GRID_COLUMNS = 6;
const PANEL_SIZE = 110;
const MARGIN_WIDTH = 12;
const MARGIN_HEIGHT = 12;
const SVG_WIDTH = PANEL_SIZE * GRID_COLUMNS + MARGIN_WIDTH * (GRID_COLUMNS - 1);
const RANK_ORDER: Record<string, number> = {
  SECRET: 0, SSS: 1, SS: 2, S: 3, AAA: 4, AA: 5, A: 6, B: 7, C: 8, "?": 9,
};

export function sortAchievementsByRank(achievements: AchievementState[]): AchievementState[] {
  return [...achievements].sort((a, b) => {
    const aRank = a.unlockedTier ? RANK_ORDER[a.unlockedTier.name] ?? 9 : 9;
    const bRank = b.unlockedTier ? RANK_ORDER[b.unlockedTier.name] ?? 9 : 9;
    if (aRank !== bRank) return aRank - bRank;
    return 0;
  });
}

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function cardMarkup(state: AchievementState, index: number): string {
  const x = (index % GRID_COLUMNS) * (PANEL_SIZE + MARGIN_WIDTH);
  const y = Math.floor(index / GRID_COLUMNS) * (PANEL_SIZE + MARGIN_HEIGHT);
  const title = escapeXml(state.definition.title);
  const rank: TrophyRank | "?" = state.unlockedTier?.name ?? "?";
  const message = escapeXml(state.unlockedTier?.message ?? "Unknown");
  const value = formatTrophyScore(state.value);
  const progressWidth = 80 * state.progress;
  const safeId = state.definition.id.replace(/[^a-z0-9-]/gi, "");

  return `
    <g transform="translate(${x} ${y})" data-trophy-card="${state.definition.id}" data-rank="${rank}">
      <title>${title} — ${message} — ${escapeXml(value)}</title>
      <rect x=".5" y=".5" width="109" height="109" rx="4.5" fill="none" stroke="none"/>
      <text x="55" y="18" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-weight="700" font-size="13" fill="${T.title}">${title}</text>
      ${iconMarkup(state.definition.icon, rank, 110).replaceAll("cup-", `cup-${safeId}-`)}
      <text x="55" y="85" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-weight="700" font-size="10.5" fill="${T.text}">${message}</text>
      <text x="55" y="97" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-weight="700" font-size="10" fill="${T.text}">${value}</text>
      <rect x="15" y="101" rx="1" width="80" height="3.2" opacity=".3" fill="${T.nextRankBar}"/>
      <rect x="15" y="101" rx="1" width="0" height="3.2" fill="${T.nextRankBar}" data-rank-progress="${progressWidth.toFixed(2)}">
        <animate attributeName="width" from="0" to="${progressWidth.toFixed(2)}" dur="1s" begin="${index * 70}ms" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" fill="freeze"/>
      </rect>
    </g>
  `;
}

export function renderTrophiesSvg(stats: GithubStats, achievements: AchievementState[]): string {
  const visible = achievements.filter((state) => !state.definition.hidden || state.unlockedTier !== null);
  const sortedAchievements = sortAchievementsByRank(visible);
  const rows = Math.max(1, Math.ceil(sortedAchievements.length / GRID_COLUMNS));
  const svgHeight = PANEL_SIZE * rows + MARGIN_HEIGHT * (rows - 1);
  const cards = sortedAchievements.map(cardMarkup).join("\n");
  const unlocked = visible.filter((state) => state.unlockedTier).length;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SVG_WIDTH}" height="${svgHeight}" viewBox="0 0 ${SVG_WIDTH} ${svgHeight}" role="img" aria-labelledby="title desc">
  <title id="title">GitHub Profile Trophies for ${escapeXml(stats.displayName)}</title>
  <desc id="desc">${visible.length} trophies in the original rank-based layout, with Tokyo Night colours and the three additional Forks, Watchers and Lines Added trophies.</desc>
  <rect width="${SVG_WIDTH}" height="${svgHeight}" fill="${T.background}" data-tokyo-night-background="true"/>
  <g data-trophy-grid="six-column">
    ${cards}
  </g>
</svg>`;
}

export function renderCurrentTrophiesSvg(stats: GithubStats): string {
  return renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));
}
