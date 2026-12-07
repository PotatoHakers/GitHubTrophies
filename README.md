# Tokyo Night Trophies

A self-hosted GitHub profile trophy board for **PotatoHakers**. It follows the original [GitHub Profile Trophy](https://github.com/soulteary/github-profile-trophy) layout and achievement rules, rendered on an opaque Tokyo Night background.

## Preview

![Tokyo Night trophy board](https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/feature/source-faithful-trophies-tokyo-night/dist/trophies-preview.svg)

## Trophy logic

The seven original public trophies are **Stars, Commits, Followers, Issues, PullRequest, Repositories, and Reviews**. Their thresholds and rank messages follow the original generator. **Experience** is also visible and uses account age in 100-day units.

Three additional trophies extend the collection:

| Trophy | Metric |
| --- | --- |
| **Forks** | Total forks across owned repositories |
| **Watchers** | Total watchers across owned repositories |
| **Lines Added** | Contributor-statistics line additions for the profile account |

The original secret achievements are retained and appear only when unlocked: **MultiLanguage** (10+ languages), **AllSuperRank** (all seven original public trophies have S rank or higher), **LongTimeUser** (10+ years), **AncientUser** (account created by 2010), **OGUser** (account created by 2008), **Joined2020**, and **Organizations** (3+ organizations).

### Rank system

Ranks follow the source project exactly: `SECRET`, `SSS`, `SS`, `S`, `AAA`, `AA`, `A`, `B`, `C`, and unranked. Cards sort from the highest rank down. The trophy cup displays the first rank letter; repeated ranks add small cups (AA/SS show one, AAA/SSS show two). A and S ranks use laurel wreaths, and SECRET uses a three-colour gradient. Progress bars show progress from the current threshold to the next one.

The original thresholds are preserved for the seven base trophies and Experience. The three additions use the same rank ladder; **Lines Added** thresholds are 50,000, 200,000, 500,000, 1,000,000, 5,000,000, 10,000,000, 20,000,000, and 50,000,000 lines.

## Data collection

- Commits include public and restricted contribution counts in GitHub's contribution collection.
- Pull requests and issues use the account's lifetime authored totals.
- Stars, repositories, forks, watchers, and language totals aggregate across owned repositories, including forks.
- Experience and account-era secret achievements use the earliest date between account creation and owned-repository creation, matching the source generator.
- Lines Added sums weekly additions for the profile account from each owned repository's contributor statistics. GitHub may temporarily return a processing response while calculating these statistics.

The generated board is a 6-column SVG grid with 110px trophies and 12px gutters. The card geometry, trophy cup, labels, point formatting, rank colours, laurel, mini-cups, sorting, and progress behaviour mirror the reference; the background uses Tokyo Night `#1a1b27`.

## Run locally

```bash
npm install
npm run typecheck
npm test
npm run build
npm run generate:sample
```

To fetch live data, create a GitHub personal access token with access to profile and repository statistics. Copy `.env.example` to `.env`, then set `GITHUB_TOKEN` and `GITHUB_LOGIN`.

```bash
npm run generate
```

Never commit `.env` or paste a personal access token into source files.

## GitHub Actions setup

1. Add a repository secret named `PROFILE_STATS_TOKEN` under **Settings → Secrets and variables → Actions**.
2. Give the token the required read access to profile and repository data.
3. Under **Settings → Actions → General → Workflow permissions**, enable **Read and write permissions**.
4. Run **Actions → Generate Tokyo Night Trophies** once. After that, generation runs daily.

## Embed in a GitHub profile README

```html
<p align="center">
  <img src="https://raw.githubusercontent.com/PotatoHakers/GitHubTrophies/master/dist/trophies.svg" width="720" alt="GitHub trophies" />
</p>
```

## Configure trophies

Edit `src/config/achievements.ts` to configure trophy names, thresholds, and unlock conditions. Edit `src/renderer/icons.ts` to refine the cup artwork and `src/config/theme.ts` to adjust Tokyo Night colours.

## License

MIT
