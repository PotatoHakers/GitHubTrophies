import type { GithubStats, LanguageStat } from "../types.js";
import { calculateStreaks } from "../engine/streaks.js";

const GRAPHQL_ENDPOINT = "https://api.github.com/graphql";

interface GraphQLResponse {
  data?: {
    user?: {
      login: string;
      name: string | null;
      contributionsCollection: {
        totalCommitContributions: number;
        totalPullRequestContributions: number;
        totalIssueContributions: number;
        totalPullRequestReviewContributions: number;
        contributionCalendar: {
          totalContributions: number;
          weeks: Array<{ contributionDays: Array<{ date: string; contributionCount: number }> }>;
        };
      };
      repositories: {
        totalCount: number;
        nodes: Array<{
          stargazerCount: number;
          languages: { edges: Array<{ size: number; node: { name: string } }> };
        }>;
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

const QUERY = `
  query TrophyStats($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      login
      name
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        totalPullRequestReviewContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
      repositories(ownerAffiliations: OWNER, first: 100, isFork: false) {
        totalCount
        nodes {
          stargazerCount
          languages(first: 20, orderBy: SIZE) {
            edges {
              size
              node { name }
            }
          }
        }
      }
    }
  }
`;

export async function fetchGithubStats(login: string, token: string): Promise<GithubStats> {
  const end = new Date();
  const start = new Date(end.getTime() - 365 * 86_400_000);
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/vnd.github+json",
      "User-Agent": "tokyo-night-trophies",
    },
    body: JSON.stringify({
      query: QUERY,
      variables: { login, from: start.toISOString(), to: end.toISOString() },
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL request failed (${response.status}): ${response.statusText}`);
  }

  const payload = await response.json() as GraphQLResponse;
  if (payload.errors?.length) {
    throw new Error(`GitHub GraphQL error: ${payload.errors.map((error) => error.message).join("; ")}`);
  }

  const user = payload.data?.user;
  if (!user) {
    throw new Error(`GitHub user "${login}" was not found or is not accessible to this token.`);
  }

  const contributionDays = user.contributionsCollection.contributionCalendar.weeks.flatMap(
    (week) => week.contributionDays,
  );
  const streaks = calculateStreaks(contributionDays);

  const languageBytes = new Map<string, number>();
  let stars = 0;
  for (const repository of user.repositories.nodes) {
    stars += repository.stargazerCount;
    for (const edge of repository.languages.edges) {
      languageBytes.set(edge.node.name, (languageBytes.get(edge.node.name) ?? 0) + edge.size);
    }
  }

  const totalLanguageBytes = [...languageBytes.values()].reduce((sum, bytes) => sum + bytes, 0);
  const languages: LanguageStat[] = [...languageBytes.entries()]
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage: totalLanguageBytes > 0 ? (bytes / totalLanguageBytes) * 100 : 0,
    }))
    .sort((a, b) => b.bytes - a.bytes);

  const collection = user.contributionsCollection;
  return {
    login: user.login,
    displayName: user.name ?? user.login,
    generatedAt: new Date().toISOString(),
    periodStart: start.toISOString().slice(0, 10),
    periodEnd: end.toISOString().slice(0, 10),
    commits: collection.totalCommitContributions,
    pullRequests: collection.totalPullRequestContributions,
    issues: collection.totalIssueContributions,
    reviews: collection.totalPullRequestReviewContributions,
    stars,
    repositories: user.repositories.totalCount,
    uniqueLanguages: languages.length,
    contributions: collection.contributionCalendar.totalContributions,
    currentStreak: streaks.currentStreak,
    longestStreak: streaks.longestStreak,
    languages,
  };
}
