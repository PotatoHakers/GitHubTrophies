import type { AchievementDefinition } from "../types.js";

const SYMBOLS: Record<AchievementDefinition["icon"], string> = {
  code: '<path d="m20 20-9 9 9 9m18-18 9 9-9 9m-5-24-8 48"/>',
  "pull-request": '<circle cx="17" cy="16" r="5"/><circle cx="41" cy="42" r="5"/><path d="M17 21v15a9 9 0 0 0 9 9h10M41 37V27a11 11 0 0 0-11-11h-5m-5-5-5 5 5 5"/>',
  review: '<path d="m9 29 12 12 27-28"/><path d="m29 5 7 4 8-1 3 8 6 5-3 8 1 8-8 4-4 7-8-2-7 4-5-7-8-2 1-8-4-7 6-6-1-8 8-2Z" opacity=".35"/>',
  star: '<path d="m29 7 6.7 13.6 15 2.2-10.8 10.5 2.6 14.9L29 41.2l-13.5 7.1 2.6-14.9L7.3 22.8l15-2.2L29 7Z"/>',
  globe: '<circle cx="29" cy="29" r="20"/><path d="M9 29h40M29 9c6 6 9 13 9 20s-3 14-9 20c-6-6-9-13-9-20s3-14 9-20Z"/>',
  flame: '<path d="M30 7c2 10-5 12-4 19 1 4 5 5 7 1 2-3 2-7 1-10 9 8 14 16 11 25-3 8-10 12-18 11-10-1-17-9-16-19 1-8 7-14 12-19 0 7 2 10 5 10 4 0 5-6 2-18Z"/><path d="M29 35c-5 5-6 10-2 14 4 4 10 1 10-4 0-4-3-7-8-10Z"/>',
  repository: '<rect x="12" y="10" width="34" height="39" rx="5"/><path d="M19 21h20M19 29h20M19 37h12"/><circle cx="39" cy="40" r="4"/>',
  issue: '<circle cx="29" cy="29" r="20"/><path d="M29 16v15"/><circle cx="29" cy="39" r="1.8"/>',
  activity: '<path d="M7 30h9l6-14 10 29 7-15h11"/><circle cx="7" cy="30" r="2"/><circle cx="50" cy="30" r="2"/>',
  streak: '<path d="M13 43c-6-9 4-16 9-23 0 8 5 9 7 3 2-5 1-10-1-16 12 10 21 22 17 34-3 9-12 14-22 11-4-1-8-4-10-9Z"/><path d="M29 34c-5 5-6 10-2 13 4 3 9 0 9-4 0-3-3-6-7-9Z"/>',
  followers: '<circle cx="25" cy="21" r="8"/><path d="M9 48c1-10 7-15 16-15s15 5 16 15"/><path d="M42 17c6 1 9 5 9 10s-3 8-8 9m-1 2c6 1 9 4 10 10"/>',
  languages: '<path d="M10 16h26M23 10v6c0 13-7 21-15 25m4-18c4 6 10 11 17 14M39 46l8-22 8 22m-13-7h10"/>',
  "git-fork": '<circle cx="16" cy="15" r="5"/><circle cx="42" cy="15" r="5"/><circle cx="29" cy="43" r="5"/><path d="M16 20v5a8 8 0 0 0 8 8h5m13-13v5a8 8 0 0 1-8 8h-5M29 33v5"/>',
  eye: '<path d="M5 29s9-16 24-16 24 16 24 16-9 16-24 16S5 29 5 29Z"/><circle cx="29" cy="29" r="8"/><circle cx="29" cy="29" r="2" fill="#c0caf5" stroke="none"/>',
  "lines-added": '<path d="M9 15h40M9 27h32M9 39h40M9 51h25"/><path d="m41 35 8 4-8 4"/>',
};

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

/**
 * S and S+ rank ornaments are intentionally limited to the SVG artwork.
 * Their transforms preserve the approved preview proportions and spacing.
 */
function rankStarMarkup(rankLetter: string, accentColor: string): string {
  if (rankLetter === "S") {
    return `
      <g transform="translate(50 9.5) scale(1.5) translate(-50 -12.745)" data-rank-star="S" aria-label="S rank star">
        <polygon points="50.00,7.50 51.50,11.24 55.52,11.51 52.43,14.09 53.41,17.99 50.00,15.85 46.59,17.99 47.57,14.09 44.48,11.51 48.50,11.24"
          fill="${accentColor}" stroke="#ffffff" stroke-opacity=".62" stroke-width=".8" stroke-linejoin="round"/>
      </g>`;
  }

  if (rankLetter === "S+") {
    return `
      <g transform="translate(50 4.019375) scale(1.3125) translate(-50 -11.19)" data-rank-star="S+" aria-label="S+ rank star">
        <polygon points="50.00,5.50 52.35,10.76 58.65,11.19 53.80,15.24 55.35,21.36 50.00,18.00 44.65,21.36 46.20,15.24 41.35,11.19 47.65,10.76"
          fill="${accentColor}" stroke="#ffffff" stroke-opacity=".62" stroke-width=".8" stroke-linejoin="round"/>
      </g>`;
  }

  return "";
}

/** Uses each achievement's unique accent; rank letters are plain and laurels start at A. */
export function iconMarkup(
  icon: AchievementDefinition["icon"],
  accentColor: string,
  size = 68,
  rankLetter = "-",
): string {
  const symbol = SYMBOLS[icon];
  const id = icon.replace(/[^a-z0-9-]/gi, "");
  const showWreath = ["A", "S", "S+"].includes(rankLetter);
  const wreath = showWreath ? LAUREL_WREATH.replaceAll("currentColor", accentColor) : "";
  const rankStar = rankStarMarkup(rankLetter, accentColor);
  const starCanOverflow = rankLetter === "S+" ? ' overflow="visible"' : "";

  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100"${starCanOverflow} role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" data-rank-style="${rankLetter}">
    <defs>
      <linearGradient id="trophy-bowl-${id}" x1="26" y1="20" x2="76" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${accentColor}"/>
        <stop offset=".55" stop-color="${accentColor}" stop-opacity=".82"/>
        <stop offset="1" stop-color="#343b58"/>
      </linearGradient>
      <linearGradient id="trophy-stem-${id}" x1="38" y1="58" x2="63" y2="88" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${accentColor}"/>
        <stop offset="1" stop-color="#1a1b27"/>
      </linearGradient>
      <linearGradient id="trophy-sheen-${id}" x1="30" y1="23" x2="66" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".52"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>

    ${wreath}
    ${rankStar}

    <g data-trophy-cup="true" stroke-linecap="round" stroke-linejoin="round">
      <path d="M27 24H73V34C73 49 63 58 50 62C37 58 27 49 27 34V24Z" fill="url(#trophy-bowl-${id})" stroke="${accentColor}" stroke-width="2.8"/>
      <path d="M27 30H18C14 30 13 34 14 40C15 47 21 51 33 52M73 30H82C86 30 87 34 86 40C85 47 79 51 67 52" fill="none" stroke="${accentColor}" stroke-width="4.4"/>
      <path d="M31 27H69V34C69 45 61 52 50 56C39 52 31 45 31 34V27Z" fill="url(#trophy-sheen-${id})" stroke="none"/>
      <path d="M32 25H68" stroke="#ffffff" stroke-opacity=".65" stroke-width="1.5"/>
      <path d="M43 60V72H38V78H62V72H57V60" fill="url(#trophy-stem-${id})" stroke="${accentColor}" stroke-width="2"/>
      <path d="M32 79H68L73 87H27Z" fill="url(#trophy-stem-${id})" stroke="${accentColor}" stroke-width="2"/>
      <path d="M35 82H65" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.4"/>
      <circle cx="50" cy="41" r="14.2" fill="#c0caf5" stroke="${accentColor}" stroke-width="2.2" data-rank-medallion="true"/>
      <circle cx="50" cy="41" r="11.7" fill="none" stroke="#ffffff" stroke-opacity=".46" stroke-width=".8"/>
      <text x="50" y="46.2" text-anchor="middle" fill="#1a1b27" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="${rankLetter.length > 1 ? 11.5 : 15.5}" font-weight="800">${rankLetter}</text>
    </g>

    <g transform="translate(43.5 65.5) scale(.22)" fill="none" stroke="${accentColor}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" opacity=".78">
      ${symbol}
    </g>
  </svg>`;
}