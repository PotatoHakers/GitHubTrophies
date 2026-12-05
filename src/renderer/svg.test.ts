import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg } from "./svg.js";

test("renders twelve explained achievements with a single bold next-tier counter", () => {
  const stats = createSampleStats();
  const achievements = evaluateAchievements(stats, ACHIEVEMENTS);
  const svg = renderTrophiesSvg(stats, achievements);

  assert.equal(ACHIEVEMENTS.length, 12);
  assert.ok(svg.includes("Gerzha Alexander&apos;s trophies"));
  assert.ok(svg.includes("12 / 12 unlocked"));
  assert.equal((svg.match(/<rect width="268" height="116"/g) ?? []).length, 12);
  assert.ok(svg.includes('<animate attributeName="width"'));
  assert.ok(svg.includes("Multilanguage"));
  assert.ok(svg.includes("Programming languages used across your repositories"));
  assert.ok(svg.includes("1,250 / 2,500 TO MYTHIC"));
  assert.ok(svg.includes('font-weight="700" letter-spacing=".15"'));
  assert.ok(!svg.includes("· UNLOCKED"));
  assert.ok(!svg.includes("%"));
  assert.ok(!svg.includes('x="252" y="27"'));
});
