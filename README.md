# Tokyo Night Trophies

A self-hosted GitHub profile achievements board. It collects activity through the GitHub GraphQL API and renders the original nine-trophy design in a Tokyo Night SVG.

## Preview

![Animated Tokyo Night trophies](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg)

## The nine trophies

| Trophy | Caption | Live metric |
| --- | --- | --- |
| **MultiLanguage** | Rainbow Lang User | Distinct programming languages |
| **Repositories** | Deep Repo Creator | Owned repositories, excluding forks |
| **Commits** | Ultra Committer | Commits made in the last 365 days |
| **PullRequest** | Hyper Puller | Pull request activity in the last 365 days |
| **Issues** | High Issuer | Issue contributions in the last 365 days |
| **Stars** | You are a Star | Stars earned by your own repositories |
| **Experience** | Intermediate Dev | Days since the GitHub account was created |
| **Followers** | First Friend | People who follow the GitHub profile |
| **Reviews** | New Reviewer | Pull request reviews in the last 365 days |

The board keeps the source SVG's 720×232 canvas, 110×110 trophy tiles, six-plus-three placement, embedded trophy artwork, captions, and animated rank bars. Point labels and bar fills are updated from the profile's live GitHub statistics.

## Tokyo Night palette

The original palette is recoloured with Tokyo Night tones: deep night background, muted slate borders, lavender, blue, cyan, green, warm amber, and pink accents. The source trophy paths, gradients, tile positions, and text styling are retained.

## Stack

- Node.js 24+
- TypeScript
- GitHub GraphQL API with cursor pagination
- Animated SVG using CSS keyframes (no JavaScript or GIF)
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

```html
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg" width="720" alt="GitHub trophies" />
</p>
```

## Configure achievements

Edit `src/config/achievements.ts` to change metric thresholds. The original visual artwork and Tokyo Night recolouring are stored in `src/renderer/template.ts`.

## License

MIT
