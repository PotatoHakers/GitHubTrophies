# Repository setup

This project is already hosted at [PotatoHakers/GitHubTrophies](https://github.com/PotatoHakers/GitHubTrophies). You do not need to create another repository or run `git init`.

## Enable automatic trophy generation

1. Create a GitHub personal access token with `read:user` permission. Add private repository access only if private statistics are required.
2. In this repository, open **Settings → Secrets and variables → Actions**.
3. Add a repository secret named `PROFILE_STATS_TOKEN` containing the token.
4. Open **Settings → Actions → General → Workflow permissions** and select **Read and write permissions**.
5. Open **Actions → Generate Tokyo Night Trophies → Run workflow**.

The workflow validates the project, fetches the profile data for `PotatoHakers`, renders `dist/trophies.svg` and `dist/trophy-intro.gif`, and commits the assets only when they have changed.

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
