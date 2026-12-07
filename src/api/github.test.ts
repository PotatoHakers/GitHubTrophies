import test from "node:test";
import assert from "node:assert/strict";
import { sumContributorLinesAdded } from "./github.js";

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
