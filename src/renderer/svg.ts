import type { AchievementState, GithubStats } from "../types.js";
import { TOKYO_NIGHT as C, TROPHY_THEME as T } from "../config/theme.js";
import { abridgeScore } from "../engine/achievements.js";
import { iconMarkup } from "./icons.js";

const GRID_COLUMNS = 6;
const PANEL_SIZE = 110;
const GAP = 12;
const SVG_WIDTH = PANEL_SIZE * GRID_COLUMNS + GAP * (GRID_COLUMNS - 1);

const RANK_ORDER: Record<string, number> = {
  SECRET: 9,
  SSS: 8,
  SS: 7,
  S: 6,
  AAA: 5,
  AA: 4,
  A: 3,
  B: 2,
  C: 1,
  UNKNOWN: 0,
};

export function sortAchievementsByRank(achievements: AchievementState[]): AchievementState[] {
  return [...achievements].sort((a, b) => {
    const aRank = a.unlockedTier?.name ?? "UNKNOWN";
    const bRank = b.unlockedTier?.name ?? "UNKNOWN";
    return (RANK_ORDER[bRank] ?? 0) - (RANK_ORDER[aRank] ?? 0);
  });
}

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function renderProgressBar(id: string, progress: number): string {
  const safeId = id.replace(/[^a-z0-9_-]/gi, "");
  const width = Math.max(0, Math.min(80, 80 * progress));
  return `
    <style>
      @keyframes ${safeId}RankAnimation {
        from { width: 0px; }
        to { width: ${width.toFixed(2)}px; }
      }
      #${safeId}-rank-progress {
        animation: ${safeId}RankAnimation 1s forwards ease-in-out;
      }
    </style>
    <rect x="15" y="101" rx="1" width="80" height="3.2" opacity="0.3" fill="${T.nextRankBar}"/>
    <rect id="${safeId}-rank-progress" data-progress-width="${width.toFixed(2)}" x="15" y="101" rx="1" height="3.2" fill="${T.nextRankBar}"/>
  `;
}

function cardMarkup(state: AchievementState, index: number): string {
  const x = PANEL_SIZE * (index % GRID_COLUMNS) + GAP * (index % GRID_COLUMNS);
  const y = PANEL_SIZE * Math.floor(index / GRID_COLUMNS) + GAP * Math.floor(index / GRID_COLUMNS);
  const id = state.definition.id;
  const rank = state.unlockedTier?.name ?? "UNKNOWN";
  const message = state.unlockedTier?.message ?? "Unknown";
  const score = abridgeScore(state.value);
  const icon = iconMarkup(rank, id);

  return `
    <svg x="${x}" y="${y}" width="${PANEL_SIZE}" height="${PANEL_SIZE}" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" data-trophy-card="${escapeXml(id)}" data-rank="${rank}">
      <rect x="0.5" y="0.5" rx="4.5" width="109" height="109" stroke="#e1e4e8" fill="${C.background}" stroke-opacity="0" fill-opacity="0"/>
      ${icon}
      <text x="50%" y="18" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji" font-weight="bold" font-size="13" fill="${C.blue}">${escapeXml(state.definition.title)}</text>
      <text x="50%" y="85" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji" font-weight="bold" font-size="10.5" fill="${C.teal}">${escapeXml(message)}</text>
      <text x="50%" y="97" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji" font-weight="bold" font-size="10" fill="${C.teal}">${score}</text>
      ${renderProgressBar(id, state.progress)}
    </svg>
  `;
}

export function renderTrophiesSvg(stats: GithubStats, achievements: AchievementState[]): string {
  const visibleAchievements = sortAchievementsByRank(achievements)
    .filter((item) => !item.definition.hidden || item.unlockedTier !== null);
  const rowCount = Math.max(1, Math.ceil(visibleAchievements.length / GRID_COLUMNS));
  const height = PANEL_SIZE * rowCount + GAP * (rowCount - 1);
  const cards = visibleAchievements.map(cardMarkup).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SVG_WIDTH}" height="${height}" viewBox="0 0 ${SVG_WIDTH} ${height}" role="img" aria-labelledby="trophy-title trophy-description" data-reference-layout="github-profile-trophy">
  <title id="trophy-title">GitHub trophies for ${escapeXml(stats.displayName)}</title>
  <desc id="trophy-description">Twelve six-column achievement cards. Rank medals, laurels, small rank trophies, score labels and animated next-rank progress bars in the Tokyo Night theme.</desc>
  <rect width="${SVG_WIDTH}" height="${height}" fill="${C.background}" data-tokyo-night-background="true"/>
  ${cards}
</svg>`;
}
