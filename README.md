# Tokyo Night Trophies

A self-hosted GitHub profile achievements board. It collects profile and contribution activity through the GitHub GraphQL API and renders **12 custom vector trophies** in an animated Tokyo Night SVG.

## Preview

![Animated Tokyo Night trophies](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg)

## The 12 trophies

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
| **Yearly Contributions** | Code All Year | All GitHub contributions in the last 365 days |
| **Daily Streak** | Never Miss A Day | Current run of active days |
| **Longest Streak** | Your Personal Best | Longest run of active days |

## Visual design

Each achievement has its own hand-built SVG cup: a shaded bowl, handles, stem, base, decorative highlights, an individual glyph, and a separate level jewel. The board uses a deep Tokyo Night background with raised navy cards, slate borders, and a balanced set of pink, lavender, blue, cyan, green, amber, and teal accents.

The 12 cards use a fixed 3×4 grid. Values and progress bars are generated from the live profile stats; bars animate in a short stagger. Rank levels are independent of achievement accent colours: Locked, Bronze, Silver, Gold, Platinum, and Mythic.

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
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg" width="900" alt="GitHub trophies" />
</p>
```

## Configure achievements

Edit `src/config/achievements.ts` to adjust trophy captions, accent colours, and rank thresholds. Edit `src/renderer/icons.ts` to refine the vector cup artwork, and `src/config/theme.ts` to adjust the Tokyo Night background and palette.

## License

MIT
