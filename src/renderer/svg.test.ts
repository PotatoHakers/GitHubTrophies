import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { TROPHY_THEME } from "../config/theme.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg, sortAchievementsByRank } from "./svg.js";
import { iconMarkup } from "./icons.js";

test("renders the source-style trophy collection and three extra achievements", () => {
  const stats = createSampleStats();
  const states = evaluateAchievements(stats, ACHIEVEMENTS);
  const svg = renderTrophiesSvg(stats, states);
  const visible = states.filter((state) => !state.definition.hidden || state.unlockedTier !== null);

  assert.equal(ACHIEVEMENTS.length, 18);
  assert.equal(visible.length, 12);
  assert.equal((svg.match(/data-trophy-card=/g) ?? []).length, 12);
  assert.equal((svg.match(/<animate attributeName="width"/g) ?? []).length, 12);
  assert.ok(svg.includes('width="720"'));
  assert.ok(svg.includes('height="232"'));
  assert.ok(svg.includes(`fill="${TROPHY_THEME.background}" data-tokyo-night-background="true"`));

  for (const id of [
    "stars", "commits", "followers", "issues", "pull-request", "repositories",
    "reviews", "experience", "fork-magnet", "watch-tower", "lines-added", "multilanguage",
  ]) assert.ok(svg.includes(`data-trophy-card="${id}"`), id);

  assert.ok(svg.includes("Rainbow Lang User"));
  assert.ok(svg.includes("13pt"));
  assert.ok(svg.includes("62.4kpt"));
  assert.ok(svg.includes("18pt"));
  assert.ok(svg.includes("68pt"));
});

test("keeps original hidden achievements hidden until unlocked", () => {
  const stats = createSampleStats();
  const states = evaluateAchievements(stats, ACHIEVEMENTS);
  const svg = renderTrophiesSvg(stats, states);

  for (const id of ["all-super-rank", "long-time-user", "ancient-user", "og-user", "joined-2020", "organizations"]) {
    assert.ok(!svg.includes(`data-trophy-card="${id}"`), `${id} should remain hidden`);
  }
  assert.ok(svg.includes('data-trophy-card="multilanguage"'));
});

test("uses the original rank decorations: letter, mini cups and A/S laurels", () => {
  for (const rank of ["C", "B"]) {
    const icon = iconMarkup("star", rank as "C" | "B");
    assert.ok(!icon.includes('data-laurel-wreath="true"'));
    assert.ok(!icon.includes("data-mini-rank-cup="));
  }
  for (const rank of ["A", "AA", "AAA", "S", "SS", "SSS"]) {
    const icon = iconMarkup("star", rank as "A" | "AA" | "AAA" | "S" | "SS" | "SSS");
    assert.ok(icon.includes('data-laurel-wreath="true"'), `${rank} has laurel`);
    assert.equal((icon.match(/data-mini-rank-cup=/g) ?? []).length, rank.length - 1);
  }
  const secret = iconMarkup("globe", "SECRET");
  assert.ok(secret.includes("#ff5555"));
  assert.ok(secret.includes("#ff79c6"));
  assert.ok(secret.includes("#388bfd"));
  const unknown = iconMarkup("star", "?");
  assert.ok(unknown.includes(">?</text>"));
  assert.ok(!unknown.includes('data-laurel-wreath="true"'));
});

test("matches original trophy score thresholds and custom lines-added extension", () => {
  const byId = (id: string) => ACHIEVEMENTS.find((item) => item.id === id);
  assert.deepEqual(byId("stars")?.tiers.map((tier) => tier.requirement), [1, 10, 30, 50, 100, 200, 700, 2000]);
  assert.deepEqual(byId("commits")?.tiers.map((tier) => tier.requirement), [1, 10, 100, 200, 500, 1000, 2000, 4000]);
  assert.deepEqual(byId("experience")?.tiers.map((tier) => tier.requirement), [2, 6, 11, 18, 28, 40, 55, 70]);
  assert.deepEqual(byId("lines-added")?.tiers.map((tier) => tier.requirement), [50_000, 200_000, 500_000, 1_000_000, 5_000_000, 10_000_000, 20_000_000, 50_000_000]);
});

test("sorts trophies from SECRET down to unranked", () => {
  const states = evaluateAchievements(createSampleStats(), ACHIEVEMENTS);
  const sorted = sortAchievementsByRank(states.filter((state) => !state.definition.hidden || state.unlockedTier !== null));
  const ranks = sorted.map((state) => state.unlockedTier?.name ?? "?");
  assert.deepEqual(ranks.slice(0, 3), ["SECRET", "SS", "AAA"]);
  assert.equal(sorted.at(-1)?.unlockedTier?.name, "B");
});
