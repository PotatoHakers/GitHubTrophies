import test from "node:test";
import assert from "node:assert/strict";
import { fetchGithubStats, sumContributorLinesAdded } from "./github.js";

test("sums weekly additions for the matching GitHub contributor only", () => {
  const result = sumContributorLinesAdded([
    {
      author: { login: "PotatoHakers" },
      weeks: [{ a: 120, d: 30, c: 5 }, { a: 80, d: 10, c: 3 }],
    },
    {
      author: { login: "other-user" },
      weeks: [{ a: 900, d: 20, c: 8 }],
    },
    {
      author: null,
      weeks: [{ a: 500, d: 0, c: 1 }],
    },
  ], "potatohakers");

  assert.equal(result, 200);
});

test("returns zero when the account has no contributor entries", () => {
  assert.equal(sumContributorLinesAdded([], "PotatoHakers"), 0);
});


test("matches Activity: lifetime PRs and issues, rolling-year commits and reviews", async () => {
  const originalFetch = globalThis.fetch;
  const user = {
    login: "tester",
    name: "Test User",
    createdAt: "2020-01-01T00:00:00.000Z",
    followers: { totalCount: 5 },
    // Lifetime counts intentionally differ from contribution counts in the rolling-year collection.
    pullRequests: { totalCount: 104 },
    openIssues: { totalCount: 18 },
    closedIssues: { totalCount: 38 },
    contributionsCollection: {
      totalCommitContributions: 910,
      totalPullRequestContributions: 97,
      totalIssueContributions: 42,
      totalPullRequestReviewContributions: 4,
      contributionCalendar: {
        totalContributions: 1_481,
        weeks: [],
      },
    },
    repositories: {
      totalCount: 0,
      pageInfo: { hasNextPage: false, endCursor: null },
      nodes: [],
    },
  };

  globalThis.fetch = async () => new Response(JSON.stringify({ data: { user } }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

  try {
    const stats = await fetchGithubStats("tester", "test-token");
    assert.equal(stats.pullRequests, 104);
    assert.equal(stats.issues, 56);
    assert.equal(stats.commits, 910, "commit count remains the rolling-period contribution total");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
