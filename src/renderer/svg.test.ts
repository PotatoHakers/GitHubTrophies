import test from "node:test";
import assert from "node:assert/strict";
import { ACHIEVEMENTS } from "../config/achievements.js";
import { evaluateAchievements } from "../engine/achievements.js";
import { createSampleStats } from "../sample.js";
import { renderTrophiesSvg, sortAchievementsByRank } from "./svg.js";
import { iconMarkup } from "./icons.js";

test("renders the reference layout in a Tokyo Night background with twelve trophies", () => {
  const stats = createSampleStats();
  const states = evaluateAchievements(stats, ACHIEVEMENTS);
  const svg = renderTrophiesSvg(stats, states);

  assert.equal(ACHIEVEMENTS.length, 12);
  assert.ok(svg.includes('width="720" height="232" viewBox="0 0 720 232"'));
  assert.ok(svg.includes('data-tokyo-night-background="true"'));
  assert.ok(svg.includes('fill="#1a1b27" data-tokyo-night-background="true"'));
  assert.equal((svg.match(/data-trophy-card=/g) ?? []).length, 12);
  assert.equal((svg.match(/data-main-rank-trophy="true"/g) ?? []).length, 12);
  assert.equal((svg.match(/data-progress-width=/g) ?? []).length, 12);
  assert.equal((svg.match(/<style>/g) ?? []).length, 12);

  for (const title of [
    "MultiLanguage", "Repositories", "Commits", "PullRequest", "Issues", "Stars",
    "Experience", "Reviews", "Followers", "Forks", "Watchers", "Lines Added",
  ]) assert.ok(svg.includes(`>${title}</text>`), title + " should be rendered");
});

test("matches the reference card values, messages and rank sorting", () => {
  const stats = createSampleStats();
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));
  const cards = [...svg.matchAll(/data-trophy-card="([^"]+)" data-rank="([^"]+)"/g)]
    .map((match) => ({ id: match[1], rank: match[2] }));

  assert.deepEqual(cards.map((card) => card.id), [
    "multilanguage", "repositories", "commits", "pull-request", "issues", "stars",
    "experience", "fork-magnet", "watch-tower", "reviews", "followers", "lines-added",
  ]);
  assert.deepEqual(cards.map((card) => card.rank), [
    "SECRET", "SS", "AAA", "AAA", "A", "A", "A", "A", "A", "B", "C", "C",
  ]);
  assert.ok(svg.includes(">Rainbow Lang User</text>"));
  assert.ok(svg.includes(">Deep Repo Creator</text>"));
  assert.ok(svg.includes(">Ultra Committer</text>"));
  assert.ok(svg.includes(">Intermediate Reviewer</text>"));
  assert.ok(svg.includes(">13pt</text>"));
  assert.ok(svg.includes(">47pt</text>"));
  assert.ok(svg.includes(">62.4kpt</text>"));
});

test("uses the existing thresholds for the three added trophies", () => {
  const expected = new Map([
    ["fork-magnet", [1, 5, 15, 30, 75, 150]],
    ["watch-tower", [5, 15, 30, 75, 150, 300]],
    ["lines-added", [50_000, 200_000, 500_000, 1_000_000, 5_000_000, 10_000_000]],
  ]);
  for (const [id, thresholds] of expected) {
    const definition = ACHIEVEMENTS.find((item) => item.id === id);
    assert.ok(definition);
    assert.deepEqual(definition.tiers.map((tier) => tier.requirement), thresholds);
  }
});

test("hides the secret MultiLanguage trophy until its threshold is reached", () => {
  const stats = { ...createSampleStats(), uniqueLanguages: 9 };
  const svg = renderTrophiesSvg(stats, evaluateAchievements(stats, ACHIEVEMENTS));
  assert.ok(!svg.includes('data-trophy-card="multilanguage"'));
  assert.equal((svg.match(/data-trophy-card=/g) ?? []).length, 11);
  assert.ok(svg.includes('height="232"'));
});

test("reproduces laurel and small-cup treatments for the original rank families", () => {
  for (const rank of ["S", "SS", "SSS", "A", "AA", "AAA"]) {
    const icon = iconMarkup(rank, `test-${rank}`);
    assert.ok(icon.includes('data-rank-laurel="true"'), `${rank} should have a laurel`);
  }
  for (const rank of ["B", "C", "UNKNOWN", "SECRET"]) {
    const icon = iconMarkup(rank, `test-${rank}`);
    assert.ok(!icon.includes('data-rank-laurel="true"'), `${rank} should not have a laurel`);
  }

  assert.equal((iconMarkup("AA", "rank-aa").match(/data-mini-rank-trophy=/g) ?? []).length, 1);
  assert.equal((iconMarkup("AAA", "rank-aaa").match(/data-mini-rank-trophy=/g) ?? []).length, 2);
  assert.equal((iconMarkup("SS", "rank-ss").match(/data-mini-rank-trophy=/g) ?? []).length, 1);
  assert.equal((iconMarkup("SSS", "rank-sss").match(/data-mini-rank-trophy=/g) ?? []).length, 2);
  assert.equal((iconMarkup("SECRET", "rank-secret").match(/data-mini-rank-trophy=/g) ?? []).length, 0);
  assert.ok(iconMarkup("SECRET", "rank-secret").includes("linearGradient"));
  assert.ok(iconMarkup("SSS", "rank-sss").includes(">S</text>"));
  assert.ok(iconMarkup("AAA", "rank-aaa").includes(">A</text>"));
});

test("keeps rank sorting stable for trophies with equal ranks", () => {
  const states = evaluateAchievements(createSampleStats(), ACHIEVEMENTS);
  const sorted = sortAchievementsByRank(states);
  const ranks = sorted.map((state) => state.unlockedTier?.name ?? "UNKNOWN");
  assert.deepEqual(ranks, [
    "SECRET", "SS", "AAA", "AAA", "A", "A", "A", "A", "A", "B", "C", "C",
  ]);
  assert.equal(sorted[2]?.definition.id, "commits");
  assert.equal(sorted[3]?.definition.id, "pull-request");
});
