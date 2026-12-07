# Tokyo Night Trophies

A self-hosted GitHub profile trophy generator. It collects profile and repository statistics from GitHub and creates a twelve-card SVG in the visual style and ranking logic of the reference profile trophy.

## Preview

![Tokyo Night trophy collection](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/feature/reference-trophy-layout-tokyo-night/dist/trophies-preview.svg)

## Trophy collection

| Trophy | What it tracks |
| --- | --- |
| **MultiLanguage** | Distinct languages across the top three languages of each owned repository; hidden until 10 languages unlocks the secret trophy |
| **Repositories** | Owned repositories |
| **Commits** | Commit contributions in the last 365 days, including restricted contributions |
| **PullRequest** | Total pull requests authored |
| **Issues** | Total open and closed issues authored |
| **Stars** | Stars earned across owned repositories |
| **Experience** | Time since the earlier of account creation or the first owned repository, scored in 100-day units |
| **Reviews** | Pull request review contributions in the last 365 days |
| **Followers** | People following the profile |
| **Forks** | Total forks across owned repositories |
| **Watchers** | Total watchers across owned repositories |
| **Lines Added** | Lines added by this account across owned repositories, from GitHub contributor statistics |

## Layout and ranking

The card layout follows the supplied trophy SVG: six columns, 110×110 cards, and 12-pixel gaps. Each card contains the same trophy emblem, a rank initial, title, rank-specific message, compact score, and animated progress bar. S and A rank families receive a laurel wreath. Double and triple ranks (AA, AAA, SS, SSS) show one or two extra small trophies. MultiLanguage is the hidden secret-rank trophy and appears only after its threshold is reached.

The standard ranks, from lowest to highest, are **C, B, A, AA, AAA, S, SS, SSS**. The progress bar stays empty until the first rank is reached, then shows progress from the current rank threshold to the next. The score label follows the reference format: `pt` for values below 1,000 and one-decimal `kpt` for larger values.

The three extra metrics use the same medal, rank, laurel, and progress behavior:
- **Forks:** 1, 5, 15, 30, 75, 150.
- **Watchers:** 5, 15, 30, 75, 150, 300.
- **Lines Added:** 50,000, 200,000, 500,000, 1,000,000, 5,000,000, 10,000,000.

The canvas uses a Tokyo Night background (`#1a1b27`), blue titles, teal rank messages, and Tokyo Night rank colours for the trophy medals and progress bars.

## Run locally

Requires Node.js 24+.

```bash
npm install
npm run typecheck
npm test
npm run build
npm run generate:sample
```

To fetch live profile data, set `GITHUB_TOKEN` and `GITHUB_LOGIN` in `.env` (copy `.env.example` first). The token needs access to the profile and repositories whose statistics should be counted.

```bash
npm run generate
```

## GitHub Actions

1. Add a repository secret named `PROFILE_STATS_TOKEN`.
2. Give it `read:user` and the required repository read permissions.
3. Under **Settings → Actions → General → Workflow permissions**, enable **Read and write permissions**.
4. Run **Actions → Generate Tokyo Night Trophies** once; the workflow then updates the generated SVG daily.

## Embed in a profile README

```html
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg" width="720" alt="GitHub trophies" />
</p>
```

## Reference implementation

The medal, rank, laurel, small-cup, score, and progress mechanics are adapted from [soulteary/github-profile-trophy](https://github.com/soulteary/github-profile-trophy), distributed under the MIT license. The Tokyo Night canvas and the Forks, Watchers, and Lines Added trophy definitions extend that design.

## License

MIT
