# Tokyo Night Trophies

A self-hosted GitHub profile achievements board. It collects activity through the GitHub GraphQL API and renders **12 original achievements** in a Tokyo Night SVG.

## Preview

The generated board is the only image output. Its progress bars animate smoothly and stagger across the board when the SVG loads in a GitHub README.

![Gerzha Alexander's animated Tokyo Night trophies](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg)

## Achievements

The board shows the current level for each achievement: **Locked, Bronze, Silver, Gold, Platinum, or Mythic**. Each card displays its name, current status, metric value, and progress to the next tier.

| Achievement | What it measures |
| --- | --- |
| Commit Forge | Commits in the last 365 days |
| Pull Request Pro | Pull request contributions in the last 365 days |
| Code Reviewer | Pull request reviews in the last 365 days |
| Star Collector | Stars across owned, non-fork repositories |
| Multilanguage | Distinct languages across owned, non-fork repositories |
| Longest Streak | Longest consecutive contribution streak |
| Repository Builder | Owned, non-fork repositories |
| Issue Solver | Issue contributions in the last 365 days |
| Yearly Contributions | Total contributions in the last 365 days |
| Daily Streak | Current consecutive contribution streak |
| Community Magnet | GitHub followers |
| GitHub Veteran | Days since the GitHub account was created |

## Stack

- Node.js 24+
- TypeScript
- GitHub GraphQL API with cursor pagination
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

The CI workflow type-checks the project, runs tests, builds TypeScript, and verifies sample SVG generation. The generator commits `dist/trophies.svg` only when the board changes.

## Embed in a GitHub profile README

Paste this single image:

```html
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg" width="900" alt="Gerzha Alexander's GitHub trophies" />
</p>
```

## Configure achievements

Edit `src/config/achievements.ts` to change achievement names and tier thresholds. Edit `src/config/theme.ts` to adjust the Tokyo Night palette.

## Animation

Progress bars use SVG SMIL animations. They start at zero when the image loads, fill with a smooth easing curve, and begin in a short stagger so the board draws in progressively. This works in GitHub README image embeds without JavaScript or CSS keyframes.

## License

MIT
