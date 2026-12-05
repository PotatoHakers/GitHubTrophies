import type { AchievementState, GithubStats } from "../types.js";
import { TOKYO_NIGHT as C, RARITY_COLORS } from "../config/theme.js";
import { formatNumber } from "../engine/achievements.js";
import { iconMarkup } from "./icons.js";

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function cardMarkup(state: AchievementState, index: number): string {
  const columns = 3;
  const cardWidth = 268;
  const cardHeight = 142;
  const gapX = 16;
  const gapY = 14;
  const startX = 32;
  const startY = 102;
  const x = startX + (index % columns) * (cardWidth + gapX);
  const y = startY + Math.floor(index / columns) * (cardHeight + gapY);
  const color = state.unlockedTier?.color ?? C.muted;
  const tierName = state.unlockedTier?.name ?? "LOCKED";
  const rarity = state.unlockedTier?.rarity ?? "common";
  const tierColor = state.unlockedTier ? RARITY_COLORS[rarity] : C.muted;
  const title = escapeXml(state.definition.title);
  const description = escapeXml(state.definition.description);
  const progressWidth = 202 * state.progress;
  const value = formatNumber(state.value);
  const icon = iconMarkup(state.definition.icon, color, 48);
  const nextLabel = state.nextTier
    ? `${value} / ${formatNumber(state.nextTier.requirement)}`
    : `${value} · MAX LEVEL`;

  return `
    <g transform="translate(${x} ${y})">
      <rect width="${cardWidth}" height="${cardHeight}" rx="14" fill="${C.surface}" stroke="${C.border}" stroke-width="1"/>
      <rect x="0" y="0" width="4" height="${cardHeight}" rx="2" fill="${color}"/>
      <g transform="translate(16 14)">${icon}</g>
      <text x="76" y="29" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="15" font-weight="700">${title}</text>
      <text x="76" y="49" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="10">${description}</text>
      <rect x="76" y="60" width="${Math.min(78, tierName.length * 7 + 18)}" height="19" rx="9.5" fill="${tierColor}" fill-opacity=".16"/>
      <text x="${76 + Math.min(78, tierName.length * 7 + 18) / 2}" y="73" text-anchor="middle" fill="${tierColor}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9" font-weight="700" letter-spacing=".6">${tierName.toUpperCase()}</text>
      <text x="${cardWidth - 16}" y="74" text-anchor="end" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="15" font-weight="700">${value}</text>
      <rect x="16" y="111" width="${cardWidth - 32}" height="5" rx="2.5" fill="${C.border}"/>
      <rect x="16" y="111" width="${progressWidth}" height="5" rx="2.5" fill="${color}"/>
      <text x="16" y="132" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9">${escapeXml(nextLabel)}</text>
      <text x="${cardWidth - 16}" y="132" text-anchor="end" fill="${C.muted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9">${Math.round(state.progress * 100)}%</text>
    </g>`;
}

export function renderTrophiesSvg(stats: GithubStats, achievements: AchievementState[]): string {
  const columns = 3;
  const rows = Math.ceil(achievements.length / columns);
  const height = 102 + rows * 142 + Math.max(0, rows - 1) * 14 + 30;
  const unlocked = achievements.filter((item) => item.unlockedTier).length;
  const cards = achievements.map(cardMarkup).join("\n");
  const displayName = escapeXml(stats.displayName);
  const generatedAt = escapeXml(new Date(stats.generatedAt).toISOString().slice(0, 10));
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${height}" viewBox="0 0 900 ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${displayName}'s Tokyo Night GitHub Achievements</title>
  <desc id="desc">${unlocked} of ${achievements.length} achievements have at least one unlocked tier. Generated ${generatedAt}.</desc>
  <rect width="900" height="${height}" rx="16" fill="${C.background}"/>
  <text x="32" y="44" fill="${C.blue}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="22" font-weight="700">GitHub Achievements</text>
  <text x="32" y="67" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="11">${displayName} · ${stats.login}</text>
  <text x="868" y="44" text-anchor="end" fill="${C.purple}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="12" font-weight="700">TOKYO NIGHT</text>
  <text x="868" y="66" text-anchor="end" fill="${C.muted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="10">${unlocked} / ${achievements.length} UNLOCKED</text>
  <path d="M32 82H868" stroke="${C.border}" stroke-width="1"/>
  ${cards}
  <text x="32" y="${height - 10}" fill="${C.muted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9">Activity window: ${escapeXml(stats.periodStart)} — ${escapeXml(stats.periodEnd)} · Updated ${generatedAt}</text>
</svg>`;
}
