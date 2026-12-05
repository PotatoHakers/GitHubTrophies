import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg, sortAchievementsLikeTrophies } from "./svg.js";

test("renders twelve unique trophy badges with compact progress and synchronized bars", () => {
  const stats = createSampleStats();
  const achievements = evaluateAchievements(stats, ACHIEVEMENTS);
  const svg = renderTrophiesSvg(stats, achievements);

  assert.equal(ACHIEVEMENTS.length, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.icon)).size, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.accentColor)).size, 12);
  assert.ok(svg.includes("Pull Shark"));
  assert.ok(svg.includes("Galaxy Brain"));
  assert.ok(svg.includes("12 / 12 unlocked"));
  assert.equal((svg.match(/<rect width="268" height="116"/g) ?? []).length, 12);
  assert.equal((svg.match(/<animate attributeName="width"/g) ?? []).length, 12);
  assert.equal((svg.match(/begin="0s"/g) ?? []).length, 12);
  assert.ok(svg.includes('font-size="9.4" font-weight="700"'));
  assert.ok(svg.includes("%"));
  assert.ok(!svg.includes("TO MYTHIC"));
  assert.ok(!svg.includes("Programming languages used"));
  assert.ok(!svg.includes("description"));
});

test("sorts trophy tiers from highest to lowest, then progress, with locked trophies last", () => {
  const stats = createSampleStats();
  const states = evaluateAchievements(stats, ACHIEVEMENTS);
  const sorted = sortAchievementsLikeTrophies(states);
  const ranks = sorted.map((item) => item.unlockedTier?.name ?? "Locked");
  const order = ["Mythic", "Platinum", "Gold", "Silver", "Bronze", "Locked"];
  assert.deepEqual(ranks, [...ranks].sort((a, b) => order.indexOf(a) - order.indexOf(b)));
});
