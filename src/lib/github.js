import { GITHUB_USERNAME } from "../data/profile.js";

let request = null;

/* One shared request for every component that needs the repository list. */
export function fetchRepositories({ force = false } = {}) {
  if (!request || force) {
    request = fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { headers: { Accept: "application/vnd.github+json" } },
    )
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(
            response.status === 403 || response.status === 429
              ? "GitHub is temporarily limiting requests. Please try again shortly."
              : `GitHub could not load the repository list (HTTP ${response.status}).`,
          );
        }
        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("GitHub returned an unexpected repository response.");
        }
        return data.filter((repo) => !repo.archived);
      })
      .catch((error) => {
        request = null;
        throw error;
      });
  }
  return request;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* Repositories whose language, topics or description mention a skill. */
export function reposForSkill(repos, skill) {
  const lower = skill.toLowerCase();
  const slug = lower.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const word = new RegExp(`(^|[^a-z0-9])${escapeRegExp(lower)}([^a-z0-9+#]|$)`, "i");
  return repos.filter(
    (repo) =>
      repo.language?.toLowerCase() === lower ||
      (repo.topics ?? []).some((topic) => topic === slug || topic === lower) ||
      word.test(repo.description ?? "") ||
      word.test(repo.name.replace(/[-_]/g, " ")),
  );
}
