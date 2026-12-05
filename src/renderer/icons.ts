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
  crown: '<path d="m7 18 12 10 10-17 10 17 12-10-5 27H12L7 18Z"/><path d="M15 51h28"/>',
};

/**
 * A compact trophy medallion inspired by the linked profile SVG:
 * laurel branches frame the cup, while the achievement glyph and tier jewel
 * remain distinct. All artwork stays vector-based and accent-coloured.
 */
export function iconMarkup(
  icon: AchievementDefinition["icon"],
  accentColor: string,
  tierColor: string,
  size = 70,
): string {
  const symbol = SYMBOLS[icon];
  const id = icon.replace(/[^a-z0-9-]/gi, "");
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cup-body-${id}" x1="20" y1="15" x2="77" y2="67" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${accentColor}" stop-opacity=".98"/>
        <stop offset=".48" stop-color="${accentColor}" stop-opacity=".72"/>
        <stop offset="1" stop-color="#1a1b27" stop-opacity=".94"/>
      </linearGradient>
      <linearGradient id="cup-metal-${id}" x1="36" y1="60" x2="64" y2="94" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${accentColor}" stop-opacity=".96"/>
        <stop offset="1" stop-color="${accentColor}" stop-opacity=".42"/>
      </linearGradient>
      <linearGradient id="cup-glint-${id}" x1="28" y1="20" x2="72" y2="55" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".6"/>
        <stop offset=".55" stop-color="#ffffff" stop-opacity=".14"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <!-- Open laurel wreath, following the reference's large botanical silhouette. -->
    <g fill="${accentColor}" fill-opacity=".42" stroke="${accentColor}" stroke-opacity=".7" stroke-width=".7" stroke-linejoin="round">
      <path d="M48 87C31 77 20 61 17 43 15 29 19 17 27 8" fill="none" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M41 77C31 79 23 75 18 68 27 65 35 68 41 77Z"/>
      <path d="M33 67C23 68 16 62 12 54 22 52 29 57 33 67Z"/>
      <path d="M27 55C18 53 13 46 12 37 21 38 27 45 27 55Z"/>
      <path d="M23 43C15 38 13 30 16 22 24 26 27 35 23 43Z"/>
      <path d="M24 29C19 21 21 13 27 8 33 16 31 24 24 29Z"/>
      <path d="M52 87C69 77 80 61 83 43 85 29 81 17 73 8" fill="none" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M59 77C69 79 77 75 82 68 73 65 65 68 59 77Z"/>
      <path d="M67 67C77 68 84 62 88 54 78 52 71 57 67 67Z"/>
      <path d="M73 55C82 53 87 46 88 37 79 38 73 45 73 55Z"/>
      <path d="M77 43C85 38 87 30 84 22 76 26 73 35 77 43Z"/>
      <path d="M76 29C81 21 79 13 73 8 67 16 69 24 76 29Z"/>
    </g>

    <g transform="translate(12 8) scale(.76)">
      <circle cx="50" cy="45" r="37" fill="${accentColor}" fill-opacity=".055"/>
      <path d="M25 18H75V30C75 48 65 60 50 66C35 60 25 48 25 30V18Z" fill="url(#cup-body-${id})" stroke="${accentColor}" stroke-width="2.8" stroke-linejoin="round" data-trophy-cup="true"/>
      <path d="M25 26H14V32C14 44 22 51 36 53M75 26H86V32C86 44 78 51 64 53" fill="none" stroke="${accentColor}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M31 23H69V31C69 43 61 52 50 57C39 52 31 43 31 31V23Z" fill="url(#cup-glint-${id})"/>
      <path d="M33 22H67" stroke="#ffffff" stroke-opacity=".78" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M37 27C37 38 41 46 50 51" fill="none" stroke="#ffffff" stroke-opacity=".25" stroke-width="2.3" stroke-linecap="round"/>
      <g fill="none" stroke="#c0caf5" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" transform="translate(35 27) scale(.52)">
        ${symbol}
      </g>
      <path d="M43 66V76H36V82H64V76H57V66" fill="url(#cup-metal-${id})" stroke="${accentColor}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M30 84H70L75 91H25Z" fill="url(#cup-metal-${id})" stroke="${accentColor}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M34 87H66" stroke="#ffffff" stroke-opacity=".36" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M50 8L53 14L59 17L53 20L50 26L47 20L41 17L47 14Z" fill="${accentColor}"/>
      <path d="M83 48L85 52L89 54L85 56L83 60L81 56L77 54L81 52Z" fill="${accentColor}" fill-opacity=".8"/>
      <path d="M76 68L84 76L76 84L68 76Z" fill="${tierColor}" stroke="#1a1b27" stroke-width="2.2" data-tier-jewel="true"/>
      <path d="M76 70L82 76L76 82L70 76Z" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width=".8"/>
    </g>
  </svg>`;
}
