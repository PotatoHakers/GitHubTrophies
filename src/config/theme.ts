export const TOKYO_NIGHT = {
  background: "#1a1b27",
  surface: "#20243a",
  surfaceRaised: "#24283b",
  border: "#343b58",
  muted: "#565f89",
  text: "#c0caf5",
  textMuted: "#a9b1d6",
  blue: "#7aa2f7",
  cyan: "#7dcfff",
  purple: "#bb9af7",
  teal: "#38bdae",
  green: "#9ece6a",
  yellow: "#e0af68",
  red: "#f7768e",
} as const;

// One stable colour per level: badge, icon accent, card edge and progress bar
// all use the same token so a level is instantly recognisable.
export const TIER_COLORS = {
  locked: TOKYO_NIGHT.muted,
  bronze: "#c18b5d",
  silver: "#a9b1d6",
  gold: "#e0af68",
  platinum: "#bb9af7",
  mythic: "#7aa2f7",
  transcendent: "#38bdae",
} as const;

export const RARITY_COLORS = {
  common: TIER_COLORS.bronze,
  rare: TIER_COLORS.silver,
  epic: TIER_COLORS.gold,
  legendary: TIER_COLORS.platinum,
  mythic: TIER_COLORS.mythic,
  transcendent: TIER_COLORS.transcendent,
} as const;
