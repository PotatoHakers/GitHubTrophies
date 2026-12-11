# Tokyo Night Trophies

A self-hosted GitHub profile achievements board. It collects activity and repository statistics through the GitHub GraphQL API and renders **12 animated SVG trophies** in a compact six-column grid.

## Preview

![Animated Tokyo Night trophies](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies-preview.svg)

## The 12 trophies

| Trophy | What it tracks |
| --- | --- |
| **MultiLanguage** | Distinct programming languages across owned repositories |
| **Repositories** | Owned repositories, excluding forks |
| **Commits** | Commit contributions in the last 365 days |
| **PullRequest** | Pull requests authored by the profile (all time) |
| **Issues** | Issues associated with the profile (all time) |
| **Stars** | Stars earned across owned repositories |
| **Experience** | Days since the GitHub account was created |
| **Reviews** | Pull request reviews in the last 365 days |
| **Followers** | People following the GitHub profile |
| **Forks** | Total forks across owned repositories |
| **Watchers** | Total watchers across owned repositories |
| **Lines Added** | Lines added by this account in commits across owned repositories |

## Design

The Lines Added trophy sums GitHub contributor-statistics additions for the profile account across owned repositories. This measures cumulative added lines, not the current size of the codebase. It includes additions to tracked text and documentation files too, so it is not a source-code-only LOC count. GitHub excludes merge commits and empty commits, and reports zero additions/deletions for repositories with 10,000 or more commits.

The trophy layout follows the profile reference: six compact trophies per row, a title above each cup, a rank letter (D, C, B, A, S, or S+) in the cup, a short achievement title, the metric value, and an animated progress bar. Laurel wreaths appear from rank A upward; S and S+ also have a star centered above the cup between the laurel branches. The letter remains inside the cup medallion. Locked, D, C, and B cups have no wreath or star. Every achievement has its own distinct accent colour from the Tokyo Night palette, consistently applied to its cup, wreath (when present), card accent, and progress bar. The styling uses Tokyo Night panels, blue headings, teal labels, and an Inter/Segoe UI sans-serif font.

Metric windows mirror the GitHub Activity card: commits and pull-request reviews use a rolling 365-day contribution window; pull requests and issues are lifetime totals. Repository totals, stars, forks, watchers, followers, experience, and lines added are lifetime/current totals. Ranks: Locked (–), D, C, B, A, S, and S+. Trophies are sorted automatically from the highest earned rank to the lowest.

## Stack

- Node.js 24+
- TypeScript
- GitHub GraphQL API with repository pagination
- Animated SVG using SMIL (no JavaScript or GIF)
- GitHub Actions for CI and daily generation

## Run locally

```bash
npm install
npm run typecheck
npm test
npm run build
npm run generate:sample
```

To fetch live data, create a GitHub personal access token with `read:user` permission. Copy `.env.example` to `.env`, then fill in `GITHUB_TOKEN` and `GITHUB_LOGIN`.

```bash
npm run generate
```

Never commit `.env` or paste a personal access token into source files.

## GitHub Actions setup

1. Add a repository secret named `PROFILE_STATS_TOKEN` under **Settings → Secrets and variables → Actions**.
2. Give the token `read:user` permission.
3. Under **Settings → Actions → General → Workflow permissions**, enable **Read and write permissions**.
4. Run **Actions → Generate Tokyo Night Trophies** once. After that, generation runs daily at 05:15 UTC.

## Embed in a GitHub profile README

```html
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg" width="720" alt="GitHub trophies" />
</p>
```

## Configure trophies

Edit `src/config/achievements.ts` to change trophy names, colours, and tier thresholds. Edit `src/renderer/icons.ts` to refine the vector cup artwork, `src/config/theme.ts` to adjust the Tokyo Night palette, and `src/api/github.ts` to extend the collected statistics.

## License

MIT
