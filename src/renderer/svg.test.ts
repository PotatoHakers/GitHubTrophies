import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg, sortAchievementsLikeTrophies } from "./svg.js";
import { iconMarkup } from "./icons.js";

test("renders fifteen laurel-framed trophies in the reference-inspired Tokyo Night grid", () => {
  const stats = createSampleStats();
  const states = evaluateAchievements(stats, ACHIEVEMENTS);
  const svg = renderTrophiesSvg(stats, states);

  assert.equal(ACHIEVEMENTS.length, 15);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.icon)).size, 15);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.accentColor)).size, 15);
  assert.equal((svg.match(/data-achievement-card="/g) ?? []).length, 15);
  assert.equal((svg.match(/data-trophy-cup="true"/g) ?? []).length, 15);
  assert.equal((svg.match(/data-tier-jewel="true"/g) ?? []).length, 15);
  assert.equal((svg.match(/<animate attributeName="width"/g) ?? []).length, 15);
  assert.equal((svg.match(/<rect x="\.5" y="\.5" width="109" height="109"/g) ?? []).length, 15);
  assert.ok(svg.includes('width="720"'));
  assert.ok(svg.includes('height="354"'));
  assert.ok(svg.includes('data-tokyo-night-background="true"'));
  assert.ok(svg.includes('fill="#1a1b27"'));
  assert.ok(svg.includes("url(#tokyo-night-glow)"));
  assert.ok(svg.includes('data-trophy-grid="six-column"'));
  assert.ok(svg.includes("Commit Forge"));
  assert.ok(svg.includes("Fork Magnet"));
  assert.ok(svg.includes("Watch Tower"));
  assert.ok(svg.includes("Flagship Project"));
});

test("uses live sample metrics for the three additional trophies", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.ok(svg.includes("18 / 30"));
  assert.ok(svg.includes("68 / 75"));
  assert.ok(svg.includes("42 / 75"));
});

test("sorts highest trophy tiers first and locked trophies last", () => {
  const states = evaluateAchievements(createSampleStats(), ACHIEVEMENTS);
  const sorted = sortAchievementsLikeTrophies(states);
  const ranks = sorted.map((item) => item.unlockedTier?.name ?? "Locked");
  const order = ["Mythic", "Platinum", "Gold", "Silver", "Bronze", "Locked"];
  assert.deepEqual(ranks, [...ranks].sort((a, b) => order.indexOf(a) - order.indexOf(b)));
});

test("draws an accent laurel wreath around a detailed SVG trophy", () => {
  const icon = iconMarkup("git-fork", "#c3e88d", "#e0af68", 70);
  assert.ok(icon.includes('viewBox="0 0 100 100"'));
  assert.ok(icon.includes('data-trophy-cup="true"'));
  assert.ok(icon.includes('data-tier-jewel="true"'));
  assert.ok(icon.includes("Open laurel wreath"));
  assert.ok(icon.includes("linearGradient"));
  assert.ok(icon.includes("<path d="));
});
