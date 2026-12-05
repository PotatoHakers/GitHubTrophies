import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg, sortAchievementsLikeTrophies } from "./svg.js";
import { iconMarkup } from "./icons.js";

test("renders twelve distinct trophy cups with unique achievement colours", () => {
  const states = evaluateAchievements(createSampleStats(), ACHIEVEMENTS);
  const svg = renderTrophiesSvg(createSampleStats(), states);

  assert.equal(ACHIEVEMENTS.length, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.icon)).size, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.accentColor)).size, 12);
  assert.equal((svg.match(/<rect width="268" height="116"/g) ?? []).length, 12);
  assert.equal((svg.match(/<animate attributeName="width"/g) ?? []).length, 12);
  assert.equal((svg.match(/begin="0s"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-tier-jewel="true"/g) ?? []).length, 12);
  assert.ok(svg.includes("Pull Shark"));
  assert.ok(svg.includes("Galaxy Brain"));
  assert.ok(svg.includes("12 / 12 unlocked"));
});

test("achievement glyph sits in the cup bowl, not over the stem", () => {
  const icon = iconMarkup("code", "#7aa2f7", "#e0af68", 72);
  assert.ok(icon.includes('viewBox="0 0 70 70"'));
  assert.ok(icon.includes('transform="translate(24 13) scale(.36)"'));
  assert.ok(icon.includes('data-tier-jewel="true"'));
});

test("sorts highest trophy tiers first and locked trophies last", () => {
  const states = evaluateAchievements(createSampleStats(), ACHIEVEMENTS);
  const sorted = sortAchievementsLikeTrophies(states);
  const ranks = sorted.map((item) => item.unlockedTier?.name ?? "Locked");
  const order = ["Mythic", "Platinum", "Gold", "Silver", "Bronze", "Locked"];
  assert.deepEqual(ranks, [...ranks].sort((a, b) => order.indexOf(a) - order.indexOf(b)));
});
