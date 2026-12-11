import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { TOKYO_NIGHT } from "../config/theme.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg, sortAchievementsByRank } from "./svg.js";
import { iconMarkup } from "./icons.js";

test("renders all twelve trophies with their own Tokyo Night accent colour", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.equal(ACHIEVEMENTS.length, 12);
  const trophyColors = ACHIEVEMENTS.map((item) => item.accentColor.toLowerCase());
  assert.equal(new Set(trophyColors).size, 12, "every trophy should have a unique colour");

  const tokyoNightPalette = new Set([
    TOKYO_NIGHT.blue, TOKYO_NIGHT.cyan, TOKYO_NIGHT.purple, TOKYO_NIGHT.teal,
    TOKYO_NIGHT.green, TOKYO_NIGHT.yellow, TOKYO_NIGHT.red, TOKYO_NIGHT.textMuted,
    "#73daca", "#c3e88d", "#f5c2e7", "#ff9e64",
  ]);
  for (const color of trophyColors) {
    assert.ok(tokyoNightPalette.has(color), `${color} should be in the Tokyo Night palette`);
    assert.ok(svg.includes(color), `${color} should be used in the rendered SVG`);
  }

  assert.equal((svg.match(/data-trophy-card="/g) ?? []).length, 12);
  assert.equal((svg.match(/data-trophy-cup="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-rank-medallion="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/<animate attributeName="width"/g) ?? []).length, 12);
  assert.ok(svg.includes('width="720"'));
  assert.ok(svg.includes('height="334"'));
  assert.ok(svg.includes('data-tokyo-night-background="true"'));
  assert.ok(svg.includes('data-trophy-grid="six-column"'));

  for (const title of [
    "MultiLanguage", "Repositories", "Commits", "PullRequest", "Issues", "Stars",
    "Experience", "Reviews", "Followers", "Forks", "Watchers", "Lines Added",
  ]) assert.ok(svg.includes(title), title + " should be rendered");
});

test("renders actual metric values for the three new trophies", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));
  assert.ok(svg.includes("18 FORKS"));
  assert.ok(svg.includes("68 WATCHERS"));
  assert.ok(svg.includes("62,400 LINES"));
});

test("shows only rank letters in the cup medallions", () => {
  for (const letter of ["S+", "S", "A", "B", "C", "D", "-"]) {
    const icon = iconMarkup("git-fork", "#7dcfff", 68, letter);
    assert.ok(icon.includes(`>${letter}</text>`), `rank ${letter} should render inside the medallion`);
    assert.ok(!icon.includes("data-rank-emblem="), "no separate rank emblem");
    assert.ok(!icon.includes("M50 7L54.5"), "no separate star ornament");
    assert.ok(!icon.includes("M50 9L61 20"), "no separate diamond ornament");
  }
});

test("renders the approved star ornaments only for S and S+", () => {
  const s = iconMarkup("git-fork", "#7aa2f7", 68, "S");
  const sPlus = iconMarkup("git-fork", "#38bdae", 68, "S+");

  assert.ok(s.includes('data-rank-star="S"'));
  assert.ok(sPlus.includes('data-rank-star="S+"'));
  assert.ok(s.includes("scale(1.5)"));
  assert.ok(sPlus.includes("scale(1.3125)"));
  assert.ok(sPlus.includes('overflow="visible"'));
  assert.ok(s.includes('fill="#7aa2f7"'));
  assert.ok(sPlus.includes('fill="#38bdae"'));
  assert.ok(!s.includes('fill="#ffffff"'), "S star must not have a white overlay");
  assert.ok(!sPlus.includes('fill="#ffffff"'), "S+ star must not have a white overlay");

  for (const rank of ["-", "D", "C", "B", "A"]) {
    const icon = iconMarkup("git-fork", "#bb9af7", 68, rank);
    assert.ok(!icon.includes("data-rank-star="), `${rank} must not have a star`);
  }
});

test("uses laurel wreaths only for A, S and S+", () => {
  for (const rank of ["-", "D", "C", "B"]) {
    const icon = iconMarkup("git-fork", "#bb9af7", 68, rank);
    assert.ok(!icon.includes('data-laurel-wreath="true"'), `${rank} must have no wreath`);
  }
  for (const rank of ["A", "S", "S+"]) {
    const icon = iconMarkup("git-fork", "#bb9af7", 68, rank);
    assert.ok(icon.includes('data-laurel-wreath="true"'), `${rank} must have a wreath`);
  }
});

test("colours the whole cup and wreath with the achievement's individual accent", () => {
  const trophyColor = "#f7768e";
  const icon = iconMarkup("git-fork", trophyColor, 68, "A");
  assert.ok(icon.includes(`stop-color="${trophyColor}"`));
  assert.ok(icon.includes(`stroke="${trophyColor}"`));
  assert.ok(icon.includes(`fill="${trophyColor}"`));
  assert.ok(icon.includes('data-laurel-wreath="true"'));
});

test("uses the requested Lines Added thresholds from D through S+", () => {
  const definition = ACHIEVEMENTS.find((item) => item.id === "lines-added");
  assert.ok(definition);
  assert.deepEqual(
    definition.tiers.map((tier) => tier.requirement),
    [50_000, 200_000, 500_000, 1_000_000, 5_000_000, 10_000_000],
  );

  const sample = createSampleStats();
  const expected = [
    [0, null],
    [49_999, null],
    [50_000, "Bronze"],
    [200_000, "Silver"],
    [500_000, "Gold"],
    [1_000_000, "Platinum"],
    [5_000_000, "Mythic"],
    [10_000_000, "S+"],
  ] as const;

  for (const [linesAdded, expectedTier] of expected) {
    const stats = { ...sample, linesAdded };
    const state = evaluateAchievements(stats, ACHIEVEMENTS).find((item) => item.definition.id === "lines-added");
    assert.ok(state);
    assert.equal(state.unlockedTier?.name ?? null, expectedTier, `${linesAdded} added lines`);
  }
});

test("sorts trophies automatically from S+ down to locked", () => {
  const stats = { ...createSampleStats(), linesAdded: 90_000, commits: 90_000, stars: 90_000, followers: 0 };
  const states = evaluateAchievements(stats, ACHIEVEMENTS);
  const sorted = sortAchievementsByRank(states);
  const ranks = sorted.map((item) => item.unlockedTier?.name ?? "-");
  const rankOrder: Record<string, number> = { "S+": 6, Mythic: 5, Platinum: 4, Gold: 3, Silver: 2, Bronze: 1, "-": 0 };

  assert.equal(ranks[0], "S+");
  assert.deepEqual(ranks, [...ranks].sort((a, b) => (rankOrder[b] ?? 0) - (rankOrder[a] ?? 0)));
  assert.equal(sorted.at(-1)?.unlockedTier, null);
});
