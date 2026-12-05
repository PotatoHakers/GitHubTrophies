import type { AchievementDefinition } from "../types.js";

const SYMBOLS: Record<AchievementDefinition["icon"], string> = {
  code: '<path d="m20 20-9 9 9 9m18-18 9 9-9 9m-5-24-8 48"/>',
  "pull-request": '<circle cx="17" cy="16" r="5"/><circle cx="41" cy="42" r="5"/><path d="M17 21v15a9 9 0 0 0 9 9h10M41 37V27a11 11 0 0 0-11-11h-5m-5-5-5 5 5 5"/>',
  review: '<path d="m9 29 12 12 27-28"/><path d="m29 5 7 4 8-1 3 8 6 5-3 8 1 8-8 4-4 7-8-2-7 4-5-7-8-2 1-8-4-7 6-6-1-8 8-2Z" opacity=".35"/>',
  star: '<path d="m29 7 6.7 13.6 15 2.2-10.8 10.5 2.6 14.9L29 41.2l-13.5 7.1 2.6-14.9L7.3 22.8l15-2.2L29 7Z"/>',
  globe: '<circle cx="29" cy="29" r="20"/><path d="M9 29h40M29 9c6 6 9 13 9 20s-3 14-9 20c-6-6-9-13-9-20s3-14 9-20Z"/>',
  flame: '<path d="M30 7c2 10-5 12-4 19 1 4 5 5 7 1 2-3 2-7 1-10 9 8 14 16 11 25-3 8-10 12-18 11-10-1-17-9-16-19 1-8 7-14 12-19 0 7 2 10 5 10 4 0 5-6 2-18Z"/><path d="M29 35c-5 5-6 10-2 14 4 4 10 1 10-4 0-4-3-7-8-10Z"/>',
  repository: '<rect x="12" y="10" width="34" height="39" rx="5"/><path d="M19 21h20M19 29h20M19 37h12"/><circle cx="39" cy="40" r="4"/>',
  issue: '<circle cx="29" cy="29" r="20"/><path d="M29 16v15"/><circle cx="29" cy="39" r="1.8" fill="currentColor" stroke="none"/>',
  activity: '<path d="M7 30h9l6-14 10 29 7-15h11"/><circle cx="7" cy="30" r="2"/><circle cx="50" cy="30" r="2"/>',
  streak: '<path d="M13 43c-6-9 4-16 9-23 0 8 5 9 7 3 2-5 1-10-1-16 12 10 21 22 17 34-3 9-12 14-22 11-4-1-8-4-10-9Z"/><path d="M29 34c-5 5-6 10-2 13 4 3 9 0 9-4 0-3-3-6-7-9Z"/>',
  followers: '<circle cx="25" cy="21" r="8"/><path d="M9 48c1-10 7-15 16-15s15 5 16 15"/><path d="M42 17c6 1 9 5 9 10s-3 8-8 9m-1 2c6 1 9 4 10 10"/>',
  languages: '<path d="M10 16h26M23 10v6c0 13-7 21-15 25m4-18c4 6 10 11 17 14M39 46l8-22 8 22m-13-7h10"/>',
};

export function iconMarkup(icon: AchievementDefinition["icon"], color: string, size = 58): string {
  const symbol = SYMBOLS[icon];
  return `<svg width="${size}" height="${size}" viewBox="0 0 58 58" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17 8h24v5c0 10-5 17-12 20-7-3-12-10-12-20V8Z" fill="${color}" fill-opacity=".10"/>
      <path d="M17 13H9v5c0 8 5 12 13 13M41 13h8v5c0 8-5 12-13 13M29 33v9m-10 7h20m-17-7h14v7H22Z" opacity=".8"/>
    </g>
    <g fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" transform="translate(13 12) scale(.55)">
      ${symbol}
    </g>
  </svg>`;
}
