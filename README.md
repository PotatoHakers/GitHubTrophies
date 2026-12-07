# Tokyo Night Trophies

A self-hosted GitHub profile achievements board. It collects activity and repository statistics through the GitHub GraphQL API and renders **12 animated SVG trophies** in a compact six-column grid.

## Preview

![Animated Tokyo Night trophies](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/feature/trophy-rank-ornaments-and-lines-thresholds/dist/trophies-preview.svg)

## The 12 trophies

| Trophy | What it tracks |
| --- | --- |
| **MultiLanguage** | Distinct programming languages across owned repositories |
| **Repositories** | Owned repositories, excluding forks |
| **Commits** | Commit contributions in the last 365 days |
| **PullRequest** | Pull request contributions in the last 365 days |
| **Issues** | Issue contributions in the last 365 days |
| **Stars** | Stars earned across owned repositories |
| **Experience** | Days since the GitHub account was created |
| **Reviews** | Pull request reviews in the last 365 days |
| **Followers** | People following the GitHub profile |
| **Forks** | Total forks across owned repositories |
| **Watchers** | Total watchers across owned repositories |
| **Lines Added** | Lines added by this account in commits across owned repositories |

## Design

The Lines Added trophy sums GitHub contributor-statistics additions for the profile account across owned repositories. This measures cumulative added lines, not the current size of the codebase. It includes additions to tracked text and documentation files too, so it is not a source-code-only LOC count. GitHub excludes merge commits and empty commits, and reports zero additions/deletions for repositories with 10,000 or more commits.

The trophy layout follows the provided profile reference: six compact trophies per row, title above the cup, rank letter in the cup, short achievement title, metric value, and animated progress bar. Each rank keeps its own cup treatment and colour: —, D, and C are plain cups; B is gold; A is purple with laurels; S is blue with laurels; S+ is aquamarine with laurels. There are no decorative stars or diamonds anywhere on the cups. Cup metal, laurels, top card accent, and progress bar use the earned-rank colour, while the small achievement glyph keeps its original per-achievement colour. The styling uses Tokyo Night panels, blue headings, teal labels, and an Inter/Segoe UI sans-serif font.

Ranks: Locked (–), D, C, B, A, S, and S+. Trophies are sorted automatically from the highest earned rank to the lowest.

The **Lines Added** thresholds are: D — 50,000; C — 200,000; B — 500,000; A — 1,000,000; S — 5,000,000; S+ — 10,000,000. Below 50,000 lines, the trophy remains unranked.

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
4. Run **Actions → Generate Tokyo Night Trophies** once. After that, generation runs daily.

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
