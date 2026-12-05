import type { AchievementState, GithubStats } from "../types.js";
import { TOKYO_NIGHT as C, RARITY_COLORS } from "../config/theme.js";
import { formatNumber } from "../engine/achievements.js";
import { iconMarkup } from "./icons.js";

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function formatMetricValue(value: number, suffix = ""): string {
  return `${formatNumber(value)}${suffix}`;
}

function cardMarkup(state: AchievementState, index: number): string {
  const columns = 3;
  const cardWidth = 268;
  const cardHeight = 116;
  const gapX = 16;
  const gapY = 14;
  const startX = 32;
  const startY = 82;
  const x = startX + (index % columns) * (cardWidth + gapX);
  const y = startY + Math.floor(index / columns) * (cardHeight + gapY);
  const color = state.unlockedTier?.color ?? C.muted;
  const tierName = state.unlockedTier?.name ?? "LOCKED";
  const rarity = state.unlockedTier?.rarity ?? "common";
  const tierColor = state.unlockedTier ? RARITY_COLORS[rarity] : C.muted;
  const title = escapeXml(state.definition.title);
  const suffix = state.definition.valueSuffix ?? "";
  const value = formatMetricValue(state.value, suffix);
  const progressWidth = 236 * state.progress;
  const icon = iconMarkup(state.definition.icon, color, 38);
  const status = state.unlockedTier ? `${tierName.toUpperCase()} · UNLOCKED` : "LOCKED";
  const statusWidth = Math.max(52, status.length * 5.1 + 14);
  const nextLabel = state.nextTier
    ? `${value} / ${formatMetricValue(state.nextTier.requirement, suffix)}`
    : `${value} · MAX LEVEL`;

  return `
    <g transform="translate(${x} ${y})">
      <rect width="${cardWidth}" height="${cardHeight}" rx="13" fill="${C.surface}" stroke="${C.border}" stroke-width="1"/>
      <rect x="0" y="0" width="4" height="${cardHeight}" rx="2" fill="${color}"/>
      <g transform="translate(13 12)">${icon}</g>
      <text x="62" y="27" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="13" font-weight="700">${title}</text>
      <text x="${cardWidth - 16}" y="27" text-anchor="end" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="13" font-weight="700">${value}</text>
      <rect x="62" y="38" width="${statusWidth}" height="18" rx="9" fill="${tierColor}" fill-opacity=".16"/>
      <text x="70" y="50.5" fill="${tierColor}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="8.5" font-weight="700" letter-spacing=".35">${escapeXml(status)}</text>
      <rect x="16" y="72" width="236" height="6" rx="3" fill="${C.border}"/>
      <rect x="16" y="72" width="0" height="6" rx="3" fill="${color}">
        <animate attributeName="width" from="0" to="${progressWidth}" dur="900ms" begin="${index * 70}ms" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" fill="freeze"/>
      </rect>
      <text x="16" y="99" fill="${C.textMuted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9">${escapeXml(nextLabel)}</text>
      <text x="${cardWidth - 16}" y="99" text-anchor="end" fill="${C.muted}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="9">${Math.round(state.progress * 100)}%</text>
    </g>`;
}

export function renderTrophiesSvg(stats: GithubStats, achievements: AchievementState[]): string {
  const columns = 3;
  const rows = Math.ceil(achievements.length / columns);
  const startY = 82;
  const cardHeight = 116;
  const gapY = 14;
  const height = startY + rows * cardHeight + Math.max(0, rows - 1) * gapY + 24;
  const unlocked = achievements.filter((item) => item.unlockedTier).length;
  const cards = achievements.map(cardMarkup).join("\n");
  const headerTitle = escapeXml(`${stats.displayName}'s trophies`);
  const summary = `${unlocked} / ${achievements.length} unlocked`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${height}" viewBox="0 0 900 ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${headerTitle}</title>
  <desc id="desc">${summary}. Each progress bar animates when the image loads.</desc>
  <rect width="900" height="${height}" rx="16" fill="${C.background}"/>
  <text x="32" y="43" fill="${C.text}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="22" font-weight="700">${headerTitle}</text>
  <text x="868" y="43" text-anchor="end" fill="${C.purple}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="13" font-weight="700">${summary}</text>
  <path d="M32 62H868" stroke="${C.border}" stroke-width="1"/>
  ${cards}
</svg>`;
}
