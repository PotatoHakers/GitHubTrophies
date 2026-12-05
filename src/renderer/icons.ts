import type { AchievementDefinition } from "../types.js";

export function iconMarkup(icon: AchievementDefinition["icon"], color: string, size = 54): string {
  const common = `fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
  const paths: Record<AchievementDefinition["icon"], string> = {
    code: `<path d="M19 18 9 28l10 10M37 18l10 10-10 10M32 13l-8 30"/>`,
    "pull-request": `<circle cx="15" cy="15" r="5"/><circle cx="41" cy="41" r="5"/><path d="M15 20v18a8 8 0 0 0 8 8h13M41 36V26a11 11 0 0 0-11-11h-5M25 10l-5 5 5 5"/>`,
    review: `<path d="M11 29 23 41l22-25"/><path d="M28 7 34 10 41 9 44 16 50 21 47 28 48 36 41 40 37 47 29 46 22 50 17 44 9 42 10 34 6 27 11 21 10 13Z" opacity=".35"/>`,
    star: `<path d="m29 7 6.7 13.6 15 2.2-10.8 10.5 2.6 14.9L29 41.2l-13.5 7.1 2.6-14.9L7.3 22.8l15-2.2L29 7Z"/>`,
    globe: `<circle cx="29" cy="29" r="21"/><path d="M8 29h42M29 8c6 6 9 13 9 21s-3 15-9 21c-6-6-9-13-9-21s3-15 9-21Z"/>`,
    flame: `<path d="M30 7c2 10-5 12-4 19 1 4 5 5 7 1 2-3 2-7 1-10 9 8 14 16 11 25-3 8-10 12-18 11-10-1-17-9-16-19 1-8 7-14 12-19 0 7 2 10 5 10 4 0 5-6 2-18Z"/><path d="M29 35c-5 5-6 10-2 14 4 4 10 1 10-4 0-4-3-7-8-10Z"/>`,
    activity: `<path d="M7 30h9l6-14 10 29 7-15h11"/><circle cx="7" cy="30" r="2"/><circle cx="50" cy="30" r="2"/>`,
    repository: `<rect x="9" y="9" width="40" height="40" rx="6"/><path d="M17 20h24M17 29h24M17 38h14"/><circle cx="40" cy="39" r="4"/>`,
    issue: `<circle cx="29" cy="29" r="21"/><path d="M29 17v14"/><circle cx="29" cy="39" r="1.8" fill="${color}" stroke="none"/>`,
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 58 58" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g ${common}>${paths[icon]}</g></svg>`;
}
