# Tokyo Night Trophies

A self-hosted GitHub profile achievements board. It collects activity through the GitHub GraphQL API and renders 12 original achievements in a Tokyo Night SVG.

## Preview

![Gerzha Alexander's animated Tokyo Night trophies](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg)

## What each achievement means

| Achievement | Meaning |
| --- | --- |
| **Commit Forge** | Commits made in the last 365 days |
| **Pull Request Pro** | Pull request activity in the last 365 days |
| **Code Reviewer** | Pull request reviews in the last 365 days |
| **Star Collector** | Stars earned by your own repositories |
| **Multilanguage** | Number of distinct programming languages across your repositories |
| **Longest Streak** | Your longest run of active days in a row |
| **Repository Builder** | Your owned repositories, excluding forks |
| **Issue Solver** | Issue contributions in the last 365 days |
| **Yearly Contributions** | All GitHub contributions in the last 365 days |
| **Daily Streak** | Your current run of active days in a row |
| **Community Magnet** | People who follow your GitHub profile |
| **GitHub Veteran** | Days since your GitHub account was created |

## Achievement levels and colours

The same level always uses the same colour across the badge, card edge, icon, and progress bar:

| Level | Colour | Hex |
| --- | --- | --- |
| Locked | Muted slate | `#565F89` |
| Bronze | Warm bronze | `#C18B5D` |
| Silver | Cool silver | `#A9B1D6` |
| Gold | Tokyo amber | `#E0AF68` |
| Platinum | Tokyo violet | `#BB9AF7` |
| Mythic | Neon cyan | `#7DCFFF` |

Cards show the current level without repeating the word “unlocked”. Under the progress bar, one bold line shows the current value, the requirement for the next level, and that next level's name. A completed Mythic achievement shows **MAX LEVEL REACHED**.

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

```html
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg" width="900" alt="Gerzha Alexander's GitHub trophies" />
</p>
```

## Configure achievements

Edit `src/config/achievements.ts` to change names, explanations, and tier thresholds. Edit `src/config/theme.ts` to change the Tokyo Night palette and centralised tier colours.

## Animation

Progress bars use SVG SMIL animations. They start at zero when the image loads, fill with a smooth easing curve, and begin in a short stagger so the board draws in progressively. This works in GitHub README image embeds without JavaScript or CSS keyframes.

## License

MIT
