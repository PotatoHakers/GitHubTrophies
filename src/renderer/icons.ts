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
};

export function iconMarkup(
  icon: AchievementDefinition["icon"],
  accentColor: string,
  tierColor: string,
  size = 88,
): string {
  const symbol = SYMBOLS[icon];
  const id = icon.replace(/[^a-z0-9-]/gi, "");
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cup-${id}" x1="18" y1="14" x2="77" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${accentColor}" stop-opacity=".95"/>
        <stop offset=".48" stop-color="${accentColor}" stop-opacity=".42"/>
        <stop offset="1" stop-color="${accentColor}" stop-opacity=".16"/>
      </linearGradient>
      <linearGradient id="cup-base-${id}" x1="34" y1="65" x2="66" y2="88" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${accentColor}" stop-opacity=".75"/>
        <stop offset="1" stop-color="${accentColor}" stop-opacity=".22"/>
      </linearGradient>
    </defs>
    <circle cx="50" cy="48" r="43" fill="${accentColor}" fill-opacity=".045" stroke="${accentColor}" stroke-opacity=".18" stroke-width="1.2"/>
    <circle cx="50" cy="48" r="36" fill="none" stroke="${accentColor}" stroke-opacity=".12" stroke-dasharray="2 5"/>
    <path d="M28 18H72V31C72 47 63 58 50 63C37 58 28 47 28 31V18Z" fill="url(#cup-${id})" stroke="${accentColor}" stroke-width="2.1" stroke-linejoin="round" data-trophy-cup="true"/>
    <path d="M28 26H18V33C18 44 25 51 38 52M72 26H82V33C82 44 75 51 62 52" fill="none" stroke="${accentColor}" stroke-width="4" stroke-linecap="round"/>
    <path d="M35 24H65V31C65 41 59 49 50 53C41 49 35 41 35 31V24Z" fill="#ffffff" fill-opacity=".075"/>
    <path d="M38 22H62" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>
    <g fill="none" stroke="#ffffff" stroke-opacity=".96" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" transform="translate(31 24) scale(.66)">
      ${symbol}
    </g>
    <path d="M45 63V72H35V78H65V72H55V63" fill="url(#cup-base-${id})" stroke="${accentColor}" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M31 84H69L73 89H27Z" fill="url(#cup-base-${id})" stroke="${accentColor}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M50 10L52.2 15.3L57.5 17.5L52.2 19.7L50 25L47.8 19.7L42.5 17.5L47.8 15.3Z" fill="${accentColor}" fill-opacity=".9"/>
    <path d="M77 42L78.5 45.5L82 47L78.5 48.5L77 52L75.5 48.5L72 47L75.5 45.5Z" fill="${accentColor}" fill-opacity=".72"/>
    <path data-tier-jewel="true" d="M75 68L82 75L75 82L68 75Z" fill="${tierColor}" stroke="#1a1b27" stroke-width="2"/>
  </svg>`;
}
