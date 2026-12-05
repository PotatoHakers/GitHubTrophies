# Repository setup

This project is hosted at [PotatoHakers/GitHubTrophies](https://github.com/PotatoHakers/GitHubTrophies).

## Enable automatic trophy generation

1. Create a GitHub personal access token with `read:user` permission.
2. In this repository, open **Settings → Secrets and variables → Actions**.
3. Add a repository secret named `PROFILE_STATS_TOKEN`.
4. Under **Settings → Actions → General → Workflow permissions**, select **Read and write permissions**.
5. Open **Actions → Generate Tokyo Night Trophies → Run workflow**.

The workflow fetches the profile statistics, renders the animated `dist/trophies.svg` board with 12 achievements, and commits it only when the SVG changes.

## Local development

```bash
npm install
cp .env.example .env
# Add GITHUB_TOKEN and GITHUB_LOGIN to .env
npm run typecheck
npm test
npm run build
npm run generate:sample
```

For live data, set `GITHUB_TOKEN` and `GITHUB_LOGIN` in `.env`, then run `npm run generate`. Keep `.env` out of Git.
