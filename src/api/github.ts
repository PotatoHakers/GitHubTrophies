import type { GithubStats, LanguageStat } from "../types.js";
import { calculateStreaks } from "../engine/streaks.js";

const GRAPHQL_ENDPOINT = "https://api.github.com/graphql";
const REST_API_ENDPOINT = "https://api.github.com";

interface ContributionDay {
  date: string;
  contributionCount: number;
}

interface ContributionCollection {
  totalCommitContributions: number;
  restrictedContributionsCount: number;
  totalPullRequestContributions: number;
  totalIssueContributions: number;
  totalPullRequestReviewContributions: number;
  contributionCalendar: {
    totalContributions: number;
    weeks: Array<{ contributionDays: ContributionDay[] }>;
  };
}

interface RepositoryNode {
  name: string;
  createdAt: string;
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
  organizations?: { totalCount: number };
  openIssues?: { totalCount: number };
  closedIssues?: { totalCount: number };
  pullRequests?: { totalCount: number };
  contributionsCollection?: ContributionCollection;
  repositories?: RepositoryConnection;
}

interface ContributorWeeklyStats {
  a: number;
  d: number;
  c: number;
}

interface ContributorStatsEntry {
  author: { login: string } | null;
  weeks: ContributorWeeklyStats[];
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
      followers(first: 1) {
        totalCount
      }
      organizations(first: 1) {
        totalCount
      }
      openIssues: issues(states: OPEN) {
        totalCount
      }
      closedIssues: issues(states: CLOSED) {
        totalCount
      }
      pullRequests(first: 1) {
        totalCount
      }
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        restrictedContributionsCount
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
      repositories(ownerAffiliations: OWNER, first: 100) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          name
          createdAt
          stargazerCount
          forkCount
          watchers(first: 1) { totalCount }
          languages(first: 3, orderBy: { field: SIZE, direction: DESC }) {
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
      repositories(ownerAffiliations: OWNER, first: 100, after: $after) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          name
          createdAt
          stargazerCount
          forkCount
          watchers(first: 1) { totalCount }
          languages(first: 3, orderBy: { field: SIZE, direction: DESC }) {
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


/** Sum GitHub's weekly line additions for one contributor across repositories. */
export function sumContributorLinesAdded(entries: ContributorStatsEntry[], login: string): number {
  const normalizedLogin = login.toLowerCase();
  return entries
    .filter((entry) => entry.author?.login.toLowerCase() === normalizedLogin)
    .reduce((total, entry) => total + entry.weeks.reduce((sum, week) => sum + week.a, 0), 0);
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchRepositoryLinesAdded(
  owner: string,
  repository: string,
  login: string,
  token: string,
): Promise<number> {
  const url = `${REST_API_ENDPOINT}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/stats/contributors`;

  // GitHub computes repository statistics asynchronously and returns 202
  // until the cache is ready. Retry with a short increasing delay.
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "tokyo-night-trophies",
      },
    });

    if (response.status === 202) {
      await delay(1_000 + attempt * 1_000);
      continue;
    }
    if (response.status === 204) return 0;
    if (!response.ok) {
      throw new Error(`GitHub contributor statistics failed for ${owner}/${repository} (${response.status}): ${response.statusText}`);
    }

    const entries = await response.json() as ContributorStatsEntry[];
    return sumContributorLinesAdded(entries, login);
  }

  throw new Error(`GitHub is still calculating line statistics for ${owner}/${repository}. Try generation again shortly.`);
}

async function fetchLinesAddedAcrossRepositories(
  repositories: RepositoryNode[],
  login: string,
  token: string,
): Promise<number> {
  let total = 0;
  const batchSize = 4;

  // Keep REST traffic bounded when profiles own many repositories.
  for (let index = 0; index < repositories.length; index += batchSize) {
    const batch = repositories.slice(index, index + batchSize);
    const additions = await Promise.all(
      batch.map((repository) => fetchRepositoryLinesAdded(login, repository.name, login, token)),
    );
    total += additions.reduce((sum, value) => sum + value, 0);
  }

  return total;
}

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
  const organizations = user.organizations?.totalCount;
  const openIssues = user.openIssues?.totalCount;
  const closedIssues = user.closedIssues?.totalCount;
  const pullRequests = user.pullRequests?.totalCount;

  if (
    !collection || !initialRepositories || !createdAt || !Number.isFinite(createdAt.getTime())
    || followers === undefined || organizations === undefined || openIssues === undefined
    || closedIssues === undefined || pullRequests === undefined
  ) {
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

  for (const repository of repositories) {
    stars += repository.stargazerCount;
    forks += repository.forkCount;
    watchers += repository.watchers.totalCount;

    for (const edge of repository.languages.edges) {
      languageBytes.set(edge.node.name, (languageBytes.get(edge.node.name) ?? 0) + edge.size);
    }
  }

  const linesAdded = await fetchLinesAddedAcrossRepositories(repositories, user.login, token);
  // The reference generator anchors account experience to the earliest date
  // among the profile and its owned repositories.
  const earliestRepositoryDate = repositories.reduce((earliest, repository) => {
    const repositoryDate = new Date(repository.createdAt);
    return Number.isFinite(repositoryDate.getTime()) && repositoryDate < earliest ? repositoryDate : earliest;
  }, createdAt);
  const accountAgeDays = Math.max(0, Math.floor((end.getTime() - earliestRepositoryDate.getTime()) / 86_400_000));
  const accountCreatedYear = earliestRepositoryDate.getUTCFullYear();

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
    commits: collection.totalCommitContributions + collection.restrictedContributionsCount,
    pullRequests,
    issues: openIssues + closedIssues,
    reviews: collection.totalPullRequestReviewContributions,
    stars,
    repositories: initialRepositories.totalCount,
    uniqueLanguages: languages.length,
    contributions: collection.contributionCalendar.totalContributions,
    currentStreak: streaks.currentStreak,
    longestStreak: streaks.longestStreak,
    followers,
    accountAgeDays,
    accountAgeYears: Math.floor(accountAgeDays / 365.25),
    accountAgeHundredDays: Math.floor(accountAgeDays / 100),
    organizations,
    ancientAccount: accountCreatedYear <= 2010 ? 1 : 0,
    joined2020: accountCreatedYear === 2020 ? 1 : 0,
    ogAccount: accountCreatedYear <= 2008 ? 1 : 0,
    forks,
    watchers,
    linesAdded,
    languages,
  };
}
