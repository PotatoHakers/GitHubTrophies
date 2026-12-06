import type { GithubStats, LanguageStat } from "../types.js";
import { calculateStreaks } from "../engine/streaks.js";

const GRAPHQL_ENDPOINT = "https://api.github.com/graphql";

interface ContributionDay {
  date: string;
  contributionCount: number;
}

interface ContributionCollection {
  totalCommitContributions: number;
  totalPullRequestContributions: number;
  totalIssueContributions: number;
  totalPullRequestReviewContributions: number;
  contributionCalendar: {
    totalContributions: number;
    weeks: Array<{ contributionDays: ContributionDay[] }>;
  };
}

interface RepositoryNode {
  stargazerCount: number;
  forkCount: number;
  watchers: { totalCount: number };
  languages: {
    edges: Array<{ size: number; node: { name: string } }>;
  };
}

interface RepositoryConnection {
  totalCount: number;
  pageInfo: {
    hasNextPage: boolean;
    endCursor: string | null;
  };
  nodes: RepositoryNode[];
}

interface GraphQLUser {
  login: string;
  name: string | null;
  createdAt?: string;
  followers?: { totalCount: number };
  contributionsCollection?: ContributionCollection;
  repositories?: RepositoryConnection;
}

interface GraphQLResponse {
  data?: { user?: GraphQLUser | null };
  errors?: Array<{ message: string }>;
}

const STATS_QUERY = `
  query TrophyStats($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      login
      name
      createdAt
      followers {
        totalCount
      }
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
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          stargazerCount
          forkCount
          watchers(first: 1) { totalCount }
          languages(first: 20, orderBy: { field: SIZE, direction: DESC }) {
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

const REPOSITORIES_QUERY = `
  query TrophyRepositories($login: String!, $after: String) {
    user(login: $login) {
      login
      repositories(ownerAffiliations: OWNER, first: 100, after: $after, isFork: false) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          stargazerCount
          forkCount
          watchers(first: 1) { totalCount }
          languages(first: 20, orderBy: { field: SIZE, direction: DESC }) {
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

async function requestGraphQL(
  query: string,
  variables: Record<string, string | null>,
  token: string,
): Promise<GraphQLUser> {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/vnd.github+json",
      "User-Agent": "tokyo-night-trophies",
    },
    body: JSON.stringify({ query, variables }),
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
    throw new Error("The GitHub profile was not found or is not accessible to this token.");
  }

  return user;
}

export async function fetchGithubStats(login: string, token: string): Promise<GithubStats> {
  const end = new Date();
  const start = new Date(end.getTime() - 365 * 86_400_000);
  const dateVariables = {
    login,
    from: start.toISOString(),
    to: end.toISOString(),
  };

  const user = await requestGraphQL(STATS_QUERY, dateVariables, token);
  const collection = user.contributionsCollection;
  const initialRepositories = user.repositories;
  const createdAt = user.createdAt ? new Date(user.createdAt) : null;
  const followers = user.followers?.totalCount;

  if (!collection || !initialRepositories || !createdAt || !Number.isFinite(createdAt.getTime()) || followers === undefined) {
    throw new Error("GitHub returned an incomplete profile response.");
  }

  // GitHub connections are paginated; collect every owned, non-fork repository.
  const repositories = [...initialRepositories.nodes];
  let hasNextPage = initialRepositories.pageInfo.hasNextPage;
  let cursor = initialRepositories.pageInfo.endCursor;

  while (hasNextPage) {
    if (!cursor) {
      throw new Error("GitHub indicated another repository page but returned no pagination cursor.");
    }

    const nextPage = await requestGraphQL(
      REPOSITORIES_QUERY,
      { login, after: cursor },
      token,
    );
    const connection = nextPage.repositories;

    if (!connection) {
      throw new Error("GitHub returned an incomplete repository page.");
    }

    repositories.push(...connection.nodes);
    hasNextPage = connection.pageInfo.hasNextPage;
    cursor = connection.pageInfo.endCursor;
  }

  const contributionDays = collection.contributionCalendar.weeks.flatMap(
    (week) => week.contributionDays,
  );
  const streaks = calculateStreaks(contributionDays);

  const languageBytes = new Map<string, number>();
  let stars = 0;
  let forks = 0;
  let watchers = 0;
  let topRepositoryStars = 0;
  for (const repository of repositories) {
    stars += repository.stargazerCount;
    forks += repository.forkCount;
    watchers += repository.watchers.totalCount;
    topRepositoryStars = Math.max(topRepositoryStars, repository.stargazerCount);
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
    repositories: initialRepositories.totalCount,
    uniqueLanguages: languages.length,
    contributions: collection.contributionCalendar.totalContributions,
    currentStreak: streaks.currentStreak,
    longestStreak: streaks.longestStreak,
    followers,
    accountAgeDays: Math.max(0, Math.floor((end.getTime() - createdAt.getTime()) / 86_400_000)),
    forks,
    watchers,
    topRepositoryStars,
    languages,
  };
}
