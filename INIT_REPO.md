# Create the GitHub repository

The starter is prepared for this repository:

- Owner: `PotatoHakers`
- Name: `tokyo-night-trophies`
- Visibility: Public
- Description: `A customizable Tokyo Night GitHub achievements and trophies generator.`

## Option A — GitHub CLI

From this project directory, run:

```bash
gh auth login
gh repo create PotatoHakers/tokyo-night-trophies \
  --public \
  --description "A customizable Tokyo Night GitHub achievements and trophies generator." \
  --source=. \
  --remote=origin \
  --push
```

## Option B — GitHub website + git

1. Open https://github.com/new
2. Select `PotatoHakers` as owner and enter `tokyo-night-trophies` as the repository name.
3. Choose **Public**. Leave README, `.gitignore`, and license initialization unchecked because they are already included here.
4. In this project directory, run:

```bash
git init -b main
git add .
git commit -m "chore: bootstrap Tokyo Night Trophies"
git remote add origin https://github.com/PotatoHakers/tokyo-night-trophies.git
git push -u origin main
```

## Enable automatic generation

After the first push:

1. Add repository secret `PROFILE_STATS_TOKEN`.
2. The token should have `read:user`; add repository access only if private repository data is required.
3. In Settings → Actions → General → Workflow permissions, allow read and write permissions so the workflow can commit generated SVG/GIF files.
4. Open Actions → Generate Tokyo Night Trophies → Run workflow.

The project currently contains a sample preview. Real GitHub data is fetched after the secret is configured and the workflow is run.
