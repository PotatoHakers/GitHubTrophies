import type { AchievementState, GithubStats } from "../types.js";
import { formatNumber } from "../engine/achievements.js";
import { TROPHY_TEMPLATE } from "./template.js";

const SOURCE_POINTS: Record<string, { id: string; title: string }> = {
  "13": { id: "multilanguage", title: "MultiLanguage" },
  "47": { id: "repositories", title: "Repositories" },
  "741": { id: "commits", title: "Commits" },
  "87": { id: "pull-request", title: "PullRequest" },
  "41": { id: "issues", title: "Issues" },
  "30": { id: "stars", title: "Stars" },
  "17": { id: "experience", title: "Experience" },
  "5": { id: "followers", title: "Followers" },
  "2": { id: "reviews", title: "Reviews" },
};

export function renderTrophiesSvg(_stats: GithubStats, achievements: AchievementState[]): string {
  const byId = new Map(achievements.map((item) => [item.definition.id, item]));
  let svg = TROPHY_TEMPLATE;

  // Update all point labels in one pass so a live value cannot match a later
  // source value and accidentally shift another trophy's label.
  svg = svg.replace(/>(13|47|741|87|41|30|17|5|2)pt<\/text>/g, (_match, sourceValue: string) => {
    const source = SOURCE_POINTS[sourceValue];
    const state = source ? byId.get(source.id) : undefined;
    return ">" + formatNumber(state?.value ?? Number(sourceValue)) + "pt</text>";
  });

  for (const source of Object.values(SOURCE_POINTS)) {
    const state = byId.get(source.id);
    if (!state) continue;
    const width = Math.max(0, Math.min(80, state.progress * 80));
    const keyframes = new RegExp(
      "(@keyframes " + source.title + "RankAnimation[\\s\\S]*?to\\s*\\{\\s*width:\\s*)[0-9.]+px",
    );
    svg = svg.replace(keyframes, (_match, prefix: string) => prefix + width.toFixed(2) + "px");
  }

  return svg.trim() + "\n";
}
