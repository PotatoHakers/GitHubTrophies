import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg } from "./svg.js";

test("renders twelve explained achievements with one bold next-tier counter", () => {
  const stats = createSampleStats();
  const achievements = evaluateAchievements(stats, ACHIEVEMENTS);
  const svg = renderTrophiesSvg(stats, achievements);

  assert.equal(ACHIEVEMENTS.length, 12);
  assert.match(svg, /Gerzha Alexander&apos;s trophies/);
  assert.match(svg, /\\d+ \\/ 12 unlocked/);
  assert.equal((svg.match(/<rect width="268" height="116"/g) ?? []).length, 12);
  assert.match(svg, /<animate attributeName="width"/);
  assert.match(svg, /Multilanguage/);
  assert.match(svg, /Programming languages used across your repositories/);
  assert.match(svg, /1,250 \\/ 2,500 TO MYTHIC/);
  assert.match(svg, /font-weight="700" letter-spacing=".15"/);
  assert.doesNotMatch(svg, /· UNLOCKED|\d+%/);
  assert.doesNotMatch(svg, /x="252" y="27"/);
});
