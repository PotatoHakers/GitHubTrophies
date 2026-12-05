import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg } from "./svg.js";
import { iconMarkup } from "./icons.js";

test("renders twelve custom SVG trophy cards on a Tokyo Night background", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.equal(ACHIEVEMENTS.length, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.icon)).size, 12);
  assert.equal(new Set(ACHIEVEMENTS.map((item) => item.accentColor)).size, 12);
  assert.match(svg, /width="900"/);
  assert.match(svg, /height="612"/);
  assert.match(svg, /viewBox="0 0 900 612"/);
  assert.equal((svg.match(/data-trophy-card="/g) ?? []).length, 12);
  assert.equal((svg.match(/data-trophy-cup="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-tier-jewel="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/<animate attributeName="width"/g) ?? []).length, 12);
  assert.ok(svg.includes('data-tokyo-night-background="true"'));
  assert.ok(svg.includes("#1a1b27"));
  assert.ok(svg.includes("#20243a"));
  assert.ok(svg.includes("#c0caf5"));
  assert.ok(svg.includes("#7aa2f7"));
  assert.ok(svg.includes("#bb9af7"));
  assert.ok(svg.includes("#7dcfff"));
  assert.ok(svg.includes("#e0af68"));
  assert.ok(svg.includes("#f7768e"));

  for (const title of [
    "MultiLanguage", "Repositories", "Commits", "PullRequest", "Issues", "Stars",
    "Experience", "Followers", "Reviews", "Yearly Contributions", "Daily Streak", "Longest Streak",
  ]) assert.ok(svg.includes(title), title + " should be rendered");

  for (const subtitle of [
    "Rainbow Lang User", "Deep Repo Creator", "Ultra Committer", "Hyper Puller",
    "High Issuer", "You are a Star", "Intermediate Dev", "First Friend", "New Reviewer",
    "Code All Year", "Never Miss A Day", "Your Personal Best",
  ]) assert.ok(svg.includes(subtitle), subtitle + " should be rendered");
});

test("uses live profile metrics for values and progress animations", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.ok(svg.includes("8 languages"));
  assert.ok(svg.includes("24 repos"));
  assert.ok(svg.includes("1,250 commits"));
  assert.ok(svg.includes("2,400 contributions"));
  assert.ok(svg.includes("20 days"));
  assert.ok(svg.includes("31 days"));
  assert.ok(svg.includes('begin="0ms"'));
  assert.ok(svg.includes('begin="715ms"'));
  assert.ok(svg.includes('to="150.00"'));
});

test("keeps the twelve trophies in a stable order", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));
  const titles = [
    "MultiLanguage", "Repositories", "Commits", "PullRequest", "Issues", "Stars",
    "Experience", "Followers", "Reviews", "Yearly Contributions", "Daily Streak", "Longest Streak",
  ];
  for (let i = 0; i < titles.length - 1; i += 1) {
    const current = titles[i] ?? "";
    const next = titles[i + 1] ?? "";
    assert.ok(svg.indexOf(current) < svg.indexOf(next));
  }
});

test("draws a layered vector trophy with an independent level jewel", () => {
  const icon = iconMarkup("code", "#7aa2f7", "#e0af68", 88);
  assert.ok(icon.includes('viewBox="0 0 100 100"'));
  assert.ok(icon.includes('data-trophy-cup="true"'));
  assert.ok(icon.includes("<linearGradient"));
  assert.ok(icon.includes("cup-code"));
  assert.ok(icon.includes('data-tier-jewel="true"'));
});
