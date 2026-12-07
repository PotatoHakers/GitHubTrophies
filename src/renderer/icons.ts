import type { AchievementDefinition, TrophyRank } from "../types.js";
import { TROPHY_THEME as T } from "../config/theme.js";

const LAUREL_WREATH = `
  <g data-laurel-wreath="true" fill="currentColor" stroke="currentColor" stroke-linejoin="round">
    <path d="M43 88C24 78 13 61 14 41C14 26 20 15 29 8" fill="none" stroke-width="2.8" stroke-linecap="round" opacity=".82"/>
    <path d="M57 88C76 78 87 61 86 41C86 26 80 15 71 8" fill="none" stroke-width="2.8" stroke-linecap="round" opacity=".82"/>
    <path d="M37 80C27 82 19 76 15 68C25 65 33 70 37 80Z" opacity=".88"/>
    <path d="M29 69C19 69 13 62 11 53C22 52 28 59 29 69Z" opacity=".82"/>
    <path d="M23 56C14 53 10 45 11 36C21 38 25 46 23 56Z" opacity=".78"/>
    <path d="M21 42C13 36 12 27 17 19C25 26 26 35 21 42Z" opacity=".76"/>
    <path d="M25 27C20 18 23 11 29 8C34 18 32 24 25 27Z" opacity=".72"/>
    <path d="M63 80C73 82 81 76 85 68C75 65 67 70 63 80Z" opacity=".88"/>
    <path d="M71 69C81 69 87 62 89 53C78 52 72 59 71 69Z" opacity=".82"/>
    <path d="M77 56C86 53 90 45 89 36C79 38 75 46 77 56Z" opacity=".78"/>
    <path d="M79 42C87 36 88 27 83 19C75 26 74 35 79 42Z" opacity=".76"/>
    <path d="M75 27C80 18 77 11 71 8C66 18 68 24 75 27Z" opacity=".72"/>
  </g>
`;

const CUP_PATHS = `
  <path d="M7 10h2v4H7v-4z"/>
  <path d="M10 11c0 .552-.895 1-2 1s-2-.448-2-1 .895-1 2-1 2 .448 2 1z"/>
  <path fill-rule="evenodd" d="M12.5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-3 2a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm-6-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-3 2a3 3 0 1 1 6 0 3 3 0 0 1-6 0z"/>
  <path d="M3 1h10c-.495 3.467-.5 10-5 10S3.495 4.467 3 1zm0 15a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1H3zm2-1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1H5z"/>
`;

function rankPalette(rank: TrophyRank): { base: string; shadow: string; text: string; gradient: string; laurel: boolean } {
  if (rank === "SECRET") {
    return {
      base: T.secretRank1,
      shadow: T.secretRank3,
      text: T.secretRankText,
      gradient: `<stop offset="0%" stop-color="${T.secretRank1}"/><stop offset="50%" stop-color="${T.secretRank2}"/><stop offset="100%" stop-color="${T.secretRank3}"/>`,
      laurel: false,
    };
  }
  if (rank.startsWith("S")) return { base: T.sRankBase, shadow: T.sRankShadow, text: T.sRankText, gradient: `<stop offset="0%" stop-color="${T.sRankBase}"/><stop offset="70%" stop-color="${T.sRankBase}"/><stop offset="100%" stop-color="${T.sRankShadow}"/>`, laurel: true };
  if (rank.startsWith("A")) return { base: T.aRankBase, shadow: T.aRankShadow, text: T.aRankText, gradient: `<stop offset="0%" stop-color="${T.aRankBase}"/><stop offset="70%" stop-color="${T.aRankBase}"/><stop offset="100%" stop-color="${T.aRankShadow}"/>`, laurel: true };
  if (rank === "B") return { base: T.bRankBase, shadow: T.bRankShadow, text: T.bRankText, gradient: `<stop offset="0%" stop-color="${T.bRankBase}"/><stop offset="70%" stop-color="${T.bRankBase}"/><stop offset="100%" stop-color="${T.bRankShadow}"/>`, laurel: false };
  return { base: T.defaultRankBase, shadow: T.defaultRankShadow, text: T.defaultRankText, gradient: `<stop offset="0%" stop-color="${T.defaultRankBase}"/><stop offset="50%" stop-color="${T.defaultRankBase}"/><stop offset="100%" stop-color="${T.defaultRankShadow}"/>`, laurel: false };
}

function cupSvg(iconId: string, rank: TrophyRank | "?", color: string, textColor: string): string {
  const firstLetter = rank === "?" ? "?" : rank.charAt(0);
  return `
    <svg x="28" y="20" width="100" height="100" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cup-${iconId}" gradientTransform="rotate(45)">
          ${rankPalette(rank === "?" ? "C" : rank).gradient}
        </linearGradient>
      </defs>
      <g fill="url(#cup-${iconId})">
        ${CUP_PATHS}
      </g>
      <circle cx="8" cy="6" r="4" fill="${T.iconCircle}"/>
      <text x="6" y="8" font-family="Courier,Monospace" font-size="7" fill="${textColor}">${firstLetter}</text>
    </svg>
  `;
}

function miniCups(rank: TrophyRank, textColor: string): string {
  const count = rank.length - 1;
  if (count !== 1 && count !== 2) return "";
  const xs = count === 1 ? [68] : [7, 68];
  return xs.map((x, i) => `
    <svg x="${x}" y="35" width="65" height="65" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg" data-mini-rank-cup="${i + 1}">
      <g fill="${rankPalette(rank).base}">${CUP_PATHS}</g>
      <circle cx="8" cy="6" r="4" fill="${T.iconCircle}"/>
      <text x="6" y="8" font-family="Courier,Monospace" font-size="7" fill="${textColor}">${rank.charAt(0)}</text>
    </svg>
  `).join("");
}

export function iconMarkup(
  icon: AchievementDefinition["icon"],
  rank: TrophyRank | "?",
  size = 110,
): string {
  const safeId = icon.replace(/[^a-z0-9-]/gi, "");
  const visualRank = rank === "?" ? "C" : rank;
  const palette = rankPalette(visualRank);
  const wreath = rank !== "?" && palette.laurel ? LAUREL_WREATH.replaceAll("currentColor", T.laurel) : "";
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 110 110" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" data-rank="${rank}">
      ${wreath}
      ${rank === "?" ? "" : miniCups(visualRank, palette.text)}
      ${cupSvg(safeId, rank, palette.base, palette.text)}
    </svg>
  `;
}
