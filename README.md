# Tokyo Night Trophies

A self-hosted GitHub profile achievements board. It collects activity and repository statistics through the GitHub GraphQL API and renders **15 animated SVG trophies**.

## Preview

![Animated Tokyo Night trophies](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg)

## The 15 trophies

| Trophy | What it tracks |
| --- | --- |
| **Commit Forge** | Commits made in the last 365 days |
| **Pull Shark** | Pull request contributions in the last 365 days |
| **Galaxy Brain** | Pull request reviews in the last 365 days |
| **Starstruck** | Stars earned across owned repositories |
| **Polyglot** | Distinct programming languages across owned repositories |
| **Streak Master** | Longest run of active days |
| **Repo Architect** | Owned repositories, excluding forks |
| **Issue Hunter** | Issue contributions in the last 365 days |
| **Year of Code** | All GitHub contributions in the last 365 days |
| **Daily Grind** | Current run of active days |
| **Community Builder** | People following the GitHub profile |
| **GitHub Veteran** | Days since the GitHub account was created |
| **Fork Magnet** | Total forks across owned repositories |
| **Watch Tower** | Total watchers across owned repositories |
| **Flagship Project** | Stars on the most-starred owned repository |

## Design

The original 12 achievement identities are retained and expanded to 15. The visual layout follows the linked profile trophy SVG: compact 110×110 transparent tiles in a six-column grid, with a gold title, large laurel wreath, custom coloured cup, rank label, value threshold, and animated progress bar. A Tokyo Night background and subtle radial glows tie the collection together.

Each trophy is drawn as layered SVG: an open botanical laurel wreath frames a gradient cup bowl with curved handles, reflective highlight, stem, pedestal, individual achievement glyph, and a separate jewel for its current level. Progress bars animate when the SVG loads. The level remains independent from the permanent achievement colour.

Levels: Locked, Bronze, Silver, Gold, Platinum, and Mythic.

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
