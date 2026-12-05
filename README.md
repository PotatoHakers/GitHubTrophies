# Tokyo Night Trophies

A self-hosted GitHub achievements generator built with TypeScript. It collects profile activity with the GitHub GraphQL API and renders an original Tokyo Night trophy board as SVG, plus a one-shot animated GIF intro.

## Preview

A demo generated from sample data is included below. Real output is written to `dist/` by the generator and refreshed by GitHub Actions:

![Tokyo Night trophy intro animation](preview/trophy-intro.gif)

![Tokyo Night achievement board preview](preview/trophies.svg)

- `dist/trophies.svg` — static, crisp trophy board.
- `dist/trophy-intro.gif` — a short intro animation that plays once.

## Stack

- Node.js 24+
- TypeScript
- GitHub GraphQL API with cursor pagination
- SVG rendering with `@resvg/resvg-js`
- One-shot GIF encoding with `gifenc`
- GitHub Actions for CI and scheduled generation

## Run locally

```bash
npm install
npm run typecheck
npm test
npm run build
npm run generate:sample
```

To fetch real data, create a GitHub personal access token with the `read:user` permission. Add repository access only if you also want statistics from private repositories the token can access.

Copy `.env.example` to `.env`, then fill in `GITHUB_TOKEN` and `GITHUB_LOGIN`. The CLI loads `.env` automatically.

```bash
npm run generate
```

Never commit `.env` or paste a personal access token into source files.

## GitHub Actions setup

1. Open **Settings → Secrets and variables → Actions** and add a repository secret named `PROFILE_STATS_TOKEN`.
2. Give the token `read:user` access. Add private repository access only if you want private repository statistics.
3. Open **Settings → Actions → General → Workflow permissions** and enable **Read and write permissions** so the generator can commit updated assets.
4. Open **Actions → Generate Tokyo Night Trophies** and choose **Run workflow** for the first generation. After that, it runs daily.

The CI workflow type-checks the project, runs the test suite, builds TypeScript, and verifies the sample renderer. The generation workflow writes refreshed images into `dist/` and commits them only when their contents change.

## Embed in a GitHub profile README

After the first successful generation, add these images to your profile repository README:

```html
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophy-intro.gif" width="112" alt="Tokyo Night trophy intro" />
</p>
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg" width="900" alt="Tokyo Night GitHub achievements" />
</p>
```

The intro GIF is optional; the trophy board remains static SVG for crisp rendering.

## Configure achievements

Edit `src/config/achievements.ts`. Each achievement has a metric key and a sequence of tiers. The engine automatically determines the unlocked tier and progress towards the next one.

Edit `src/config/theme.ts` to change the Tokyo Night palette.

## Animation note

GitHub's image renderer does not reliably support animation inside SVG files. The project therefore keeps the main trophy board as SVG and generates the small intro badge as GIF. The GIF is encoded for one-shot playback; the viewer's client and accessibility preferences may still affect autoplay.

## Roadmap

- [x] Typed achievement model and tier engine
- [x] GitHub GraphQL data collector
- [x] Cursor pagination for owned repositories
- [x] Tokyo Night SVG renderer
- [x] One-shot animated GIF renderer
- [x] CI and scheduled GitHub Actions workflows
- [ ] More original trophy illustrations
- [ ] Milestones, hidden achievements, and seasonal awards
- [ ] Additional themes and layout presets
- [ ] Optional README embed snippet generator

## License

MIT
