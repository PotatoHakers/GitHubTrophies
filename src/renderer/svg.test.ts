import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg, sortAchievementsByRank } from "./svg.js";
import { iconMarkup } from "./icons.js";

test("renders the nine reference trophies plus three new trophies in Tokyo Night styling", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.equal(ACHIEVEMENTS.length, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.icon)).size, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.accentColor)).size, 12);
  assert.equal((svg.match(/data-trophy-card="/g) ?? []).length, 12);
  assert.ok((svg.match(/data-laurel-wreath="true"/g) ?? []).length > 0);
  assert.equal((svg.match(/data-trophy-cup="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-rank-medallion="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-rank-emblem=/g) ?? []).length, 0);
  assert.equal((svg.match(/<animate attributeName="width"/g) ?? []).length, 12);
  assert.ok(svg.includes('width="720"'));
  assert.ok(svg.includes('height="334"'));
  assert.ok(svg.includes('data-tokyo-night-background="true"'));
  assert.ok(svg.includes('data-trophy-grid="six-column"'));
  assert.ok(svg.includes('font-family="Inter,Segoe UI,Arial,sans-serif"'));
  assert.ok(svg.includes('fill="#7aa2f7"'));
  assert.ok(svg.includes('fill="#38bdae"'));
  assert.ok(svg.includes('fill="#1a1b27"'));

  for (const title of [
    "MultiLanguage", "Repositories", "Commits", "PullRequest", "Issues", "Stars",
    "Experience", "Reviews", "Followers", "Forks", "Watchers", "Lines Added",
  ]) assert.ok(svg.includes(title), title + " should be rendered");

  for (const subtitle of [
    "Rainbow Lang User", "Deep Repo Creator", "Ultra Committer", "Hyper Puller",
    "High Issuer", "You are a Star", "Intermediate Dev", "Intermediate Reviewer",
    "First Friend", "Fork Magnet", "Watch Tower", "Code Line Writer",
  ]) assert.ok(svg.includes(subtitle), subtitle + " should be rendered");
});

test("renders actual metric values and progress for all three new trophies", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.ok(svg.includes("18 FORKS"));
  assert.ok(svg.includes("68 WATCHERS"));
  assert.ok(svg.includes("62,400 LINES"));
});

test("supports all S/A/B/C/D rank letters inside trophy medallions", () => {
  for (const letter of ["S+", "S", "A", "B", "C", "D", "-"]) {
    const icon = iconMarkup("git-fork", "#c3e88d", "#e0af68", 68, letter);
    assert.ok(icon.includes(`>${letter}</text>`), `rank ${letter} should render inside the medallion`);
  }
});

test("uses rank colours and wreaths only for A, S, and S+, without diamonds or stars", () => {
  const styles = [
    ["-", "#565f89", false],
    ["D", "#c18b5d", false],
    ["C", "#a9b1d6", false],
    ["B", "#e0af68", false],
    ["A", "#bb9af7", true],
    ["S", "#7aa2f7", true],
    ["S+", "#38bdae", true],
  ] as const;

  for (const [rank, tierColor, hasWreath] of styles) {
    const icon = iconMarkup("git-fork", "#c3e88d", tierColor, 68, rank);
    assert.equal(icon.includes('data-laurel-wreath="true"'), hasWreath, `${rank} wreath`);
    assert.ok(icon.includes('data-trophy-cup="true"'));
    assert.ok(icon.includes('data-rank-medallion="true"'));
    assert.ok(icon.includes(`>${rank}</text>`));
    assert.ok(icon.includes(`stop-color="${tierColor}"`));
    assert.ok(icon.includes('stroke="#c3e88d"'));
    assert.ok(!icon.includes("data-rank-emblem="));
    assert.ok(!icon.includes("M50 7L54.5"));
    assert.ok(!icon.includes("M50 9L61 20"));
  }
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
