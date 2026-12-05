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

export const RARITY_COLORS = {
  common: TOKYO_NIGHT.muted,
  rare: TOKYO_NIGHT.green,
  epic: TOKYO_NIGHT.cyan,
  legendary: TOKYO_NIGHT.purple,
  mythic: TOKYO_NIGHT.yellow,
} as const;
