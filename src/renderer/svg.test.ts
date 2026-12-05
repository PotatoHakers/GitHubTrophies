import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg } from "./svg.js";

test("renders the exact nine-card source layout with Tokyo Night colors", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.equal(ACHIEVEMENTS.length, 9);
  assert.match(svg, /width="720"/);
  assert.match(svg, /height="232"/);
  assert.match(svg, /viewBox="0 0 720 232"/);
  for (const title of [
    "MultiLanguage", "Repositories", "Commits", "PullRequest", "Issues",
    "Stars", "Experience", "Followers", "Reviews",
  ]) {
    assert.ok(svg.includes("<text"));
    assert.ok(svg.includes(title));
  }
  for (const caption of [
    "Rainbow Lang User", "Deep Repo Creator", "Ultra Committer", "Hyper Puller",
    "High Issuer", "You are a Star", "Intermediate Dev", "First Friend", "New Reviewer",
  ]) {
    assert.ok(svg.includes(caption));
  }

  assert.equal((svg.match(/id="[A-Za-z]+-rank-progress"/g) ?? []).length, 9);
  assert.equal((svg.match(/@keyframes [A-Za-z]+RankAnimation/g) ?? []).length, 9);
  assert.equal((svg.match(/pt<\/text>/g) ?? []).length, 9);
  for (const oldColor of ["#e1e4e8", "#282c34", "#e06c75", "#c678dd", "#61afef", "#e5c07b", "#98c379", "#56b6c2", "#AAA", "#abb2bf", "#FFF"]) {
    assert.equal(svg.includes(oldColor), false, "old color should be replaced: " + oldColor);
  }
  assert.ok(svg.includes("#1a1b27"));
  assert.ok(svg.includes("#f7768e"));
  assert.ok(svg.includes("#bb9af7"));
  assert.ok(svg.includes("#7aa2f7"));
  assert.ok(svg.includes("#e0af68"));
  assert.ok(svg.includes("#9ece6a"));
  assert.ok(svg.includes("#7dcfff"));
});

test("keeps trophy order fixed and updates labels and animated bars from live stats", () => {
  const stats = { ...createSampleStats(), uniqueLanguages: 8, repositories: 24, commits: 1_250 };
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));

  assert.ok(svg.includes(">8pt</text>"));
  assert.ok(svg.includes(">24pt</text>"));
  assert.ok(svg.includes(">1,250pt</text>"));
  assert.ok(svg.includes("width: 40.00px"));
  assert.ok(svg.indexOf("MultiLanguage") < svg.indexOf("Repositories"));
  assert.ok(svg.indexOf("Repositories") < svg.indexOf("Commits"));
  assert.ok(svg.indexOf("Experience") < svg.indexOf("Followers"));
});
