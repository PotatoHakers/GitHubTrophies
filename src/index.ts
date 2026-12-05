import "dotenv/config";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fetchGithubStats } from "./api/github.js";
import { ACHIEVEMENTS } from "./config/achievements.js";
import { evaluateAchievements } from "./engine/achievements.js";
import { createSampleStats } from "./sample.js";
import { renderTrophiesSvg } from "./renderer/svg.js";
import { renderIntroGif } from "./renderer/intro-gif.js";

async function main(): Promise<void> {
  const sampleMode = process.argv.includes("--sample");
  const login = process.env.GITHUB_LOGIN ?? "PotatoHakers";
  const token = process.env.GITHUB_TOKEN;

  if (!sampleMode && !token) {
    throw new Error("GITHUB_TOKEN is required. Set it as an environment variable or use --sample for a local preview.");
  }

  console.log(sampleMode ? "Using sample profile data..." : `Fetching GitHub activity for ${login}...`);
  const stats = sampleMode ? createSampleStats() : await fetchGithubStats(login, token as string);
  const achievements = evaluateAchievements(stats, ACHIEVEMENTS);

  const outputDirectory = resolve(process.env.OUTPUT_DIR ?? "dist");
  await mkdir(outputDirectory, { recursive: true });

  const svg = renderTrophiesSvg(stats, achievements);
  const gif = await renderIntroGif(achievements[0]!);

  await Promise.all([
    writeFile(resolve(outputDirectory, "trophies.svg"), svg, "utf8"),
    writeFile(resolve(outputDirectory, "trophy-intro.gif"), gif),
  ]);

  console.log(`Generated ${achievements.filter((item) => item.unlockedTier).length}/${achievements.length} unlocked achievements.`);
  console.log(`SVG: ${resolve(outputDirectory, "trophies.svg")}`);
  console.log(`GIF: ${resolve(outputDirectory, "trophy-intro.gif")}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
