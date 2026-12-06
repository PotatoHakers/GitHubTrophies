import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg } from "./svg.js";
import { iconMarkup } from "./icons.js";

test("renders the nine reference trophies plus three new trophies in Tokyo Night styling", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.equal(ACHIEVEMENTS.length, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.icon)).size, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.accentColor)).size, 12);
  assert.equal((svg.match(/data-trophy-card="/g) ?? []).length, 12);
  assert.equal((svg.match(/data-laurel-wreath="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-trophy-cup="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-rank-medallion="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-tier-jewel="true"/g) ?? []).length, 12);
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
    "Experience", "Reviews", "Followers", "Forks", "Watchers", "Flagship Repo",
  ]) assert.ok(svg.includes(title), title + " should be rendered");

  for (const subtitle of [
    "Rainbow Lang User", "Deep Repo Creator", "Ultra Committer", "Hyper Puller",
    "High Issuer", "You are a Star", "Intermediate Dev", "Intermediate Reviewer",
    "First Friend", "Fork Magnet", "Watch Tower", "Standout Project",
  ]) assert.ok(svg.includes(subtitle), subtitle + " should be rendered");
});

test("renders actual metric values and progress for all three new trophies", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.ok(svg.includes("18 FORKS"));
  assert.ok(svg.includes("68 WATCHERS"));
  assert.ok(svg.includes("42 STARS"));
});

test("uses rank letters inside the trophy medallions", () => {
  const sample = createSampleStats();
  const svg = renderTrophiesSvg(sample, evaluateAchievements(sample, ACHIEVEMENTS));

  assert.ok(svg.includes(">S</text>"));
  assert.ok(svg.includes(">A</text>"));
  assert.ok(svg.includes(">B</text>"));
  assert.ok(svg.includes(">C</text>"));
});

test("draws a laurel-wreathed trophy in clean vector paths", () => {
  const icon = iconMarkup("git-fork", "#c3e88d", "#e0af68", 68, "A");
  assert.ok(icon.includes('viewBox="0 0 100 100"'));
  assert.ok(icon.includes('data-laurel-wreath="true"'));
  assert.ok(icon.includes('data-trophy-cup="true"'));
  assert.ok(icon.includes('data-rank-medallion="true"'));
  assert.ok(icon.includes('data-tier-jewel="true"'));
  assert.ok(icon.includes("linearGradient"));
});
