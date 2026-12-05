# Tokyo Night Trophies

A self-hosted GitHub achievements generator built with TypeScript. It collects profile activity with the GitHub GraphQL API and renders a custom Tokyo Night trophy board as SVG, plus a one-shot animated GIF intro.

> Early development — the first version focuses on the data pipeline, custom trophy rules, and GitHub Actions automation. The visual system and achievement catalog are designed to be extended.

## Preview

A small demo generated from clearly labelled sample data is included below. Real output is written to `dist/` after running the generator:

![Tokyo Night trophy intro animation](preview/trophy-intro.gif)

![Tokyo Night achievement board preview](preview/trophies.svg)

- `dist/trophies.svg` — static, crisp trophy board.
- `dist/trophy-intro.gif` — a short intro animation that plays once.

## Stack

- Node.js 24+
- TypeScript
- GitHub GraphQL API
- SVG rendering with `@resvg/resvg-js`
- One-shot GIF encoding with `gifenc`
- GitHub Actions for scheduled generation

## Run locally

```bash
npm install
npm run build
npm run generate:sample
```

To fetch real data, create a GitHub personal access token with the `read:user` permission. Add `repo` only if you also want to query private repository data that your token is allowed to access.

Copy `.env.example` to `.env`, then fill in `GITHUB_TOKEN` and `GITHUB_LOGIN`. The CLI loads `.env` automatically.

```bash
npm run build
npm run generate
```

Never commit `.env` or paste a personal access token into source files.

## GitHub Actions setup

1. Create a repository secret named `PROFILE_STATS_TOKEN`.
2. Give the token `read:user` access. Add repository access if you want private repository statistics.
3. Enable Actions and allow the workflow to create repository contents (Settings → Actions → General → Workflow permissions → Read and write permissions).
4. Run **Generate Tokyo Night Trophies** manually once, or wait for the daily schedule.

The workflow writes generated images into `dist/` and commits them only when their contents change.

## Embed in a GitHub profile README

After the first successful Actions run, add these images to your profile repository README:

```html
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/tokyo-night-trophies/main/dist/trophy-intro.gif" width="112" alt="Tokyo Night trophy intro" />
</p>
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/tokyo-night-trophies/main/dist/trophies.svg" width="900" alt="Tokyo Night GitHub achievements" />
</p>
```

The intro GIF is optional; the trophy board remains static SVG for crisp rendering.

## Configure achievements

Edit `src/config/achievements.ts`. Each achievement has a metric key and a sequence of tiers. The engine automatically determines the unlocked tier and progress towards the next one.

Edit `src/config/theme.ts` to change the Tokyo Night palette.

## Animation note

GitHub's repository image renderer does not support animation inside SVG files. The project therefore keeps the main trophy board as SVG and generates the small intro badge as GIF. The GIF is configured to play once; GitHub and the viewer's accessibility preferences may still affect autoplay.

## Roadmap

- [x] Typed achievement model and tier engine
- [x] GitHub GraphQL data collector
- [x] Tokyo Night SVG renderer
- [x] One-shot animated GIF renderer
- [x] Scheduled GitHub Actions workflow
- [ ] More original trophy illustrations
- [ ] Milestones, hidden achievements, and seasonal awards
- [ ] Additional themes and layout presets
- [ ] Optional README embed snippet generator

## License

MIT
