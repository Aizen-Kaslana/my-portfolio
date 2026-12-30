import {
  type GithubData,
  type GithubSettings,
  type GithubSummary,
} from "./types";

const TOP_LANGUAGES = 5;
const RECENT_REPOS = 4;

/** Persen bulat yang jumlahnya selalu 100 (metode sisa terbesar). */
const toPercents = (sizes: number[]) => {
  const total = sizes.reduce((sum, size) => sum + size, 0);
  const exact = sizes.map((size) => (size / total) * 100);
  const result = exact.map(Math.floor);
  let rest = 100 - result.reduce((sum, value) => sum + value, 0);
  const byRemainder = exact
    .map((value, index) => ({ index, remainder: value % 1 }))
    .sort((a, b) => b.remainder - a.remainder);
  for (const { index } of byRemainder) {
    if (rest-- <= 0) break;
    result[index]! += 1;
  }
  return result;
};

const getLanguages = (repos: GithubData["repos"]) => {
  const sizes = new Map<string, number>();
  for (const { name, size } of repos.flatMap((repo) => repo.languages)) {
    sizes.set(name, (sizes.get(name) ?? 0) + size);
  }
  const sorted = [...sizes].sort((a, b) => b[1] - a[1]);
  const top: { name: string | null; size: number }[] = sorted
    .slice(0, TOP_LANGUAGES)
    .map(([name, size]) => ({ name, size }));
  const others = sorted
    .slice(TOP_LANGUAGES)
    .reduce((sum, [, size]) => sum + size, 0);
  if (others > 0) top.push({ name: null, size: others });

  const percents = toPercents(top.map(({ size }) => size));
  return top
    .map(({ name }, index) => ({ name, percent: percents[index] ?? 0 }))
    .filter(({ percent }) => percent > 0);
};

/** Ringkasan untuk landing, setelah fork dan repo yang dikecualikan disaring (FR-05 sampai FR-09). */
export const summarizeGithub = (
  data: GithubData,
  settings: GithubSettings,
  fetchedAt: Date,
): GithubSummary => {
  const excluded = new Set(settings.excludedRepos);
  const repos = data.repos.filter(
    (repo) =>
      !excluded.has(repo.name) && (settings.includeForks || !repo.isFork),
  );

  return {
    publicRepos: repos.length,
    contributions: data.contributions,
    languages: getLanguages(repos),
    recentRepos: repos
      .flatMap((repo) =>
        repo.pushedAt ? [{ ...repo, pushedAt: new Date(repo.pushedAt) }] : [],
      )
      .sort((a, b) => b.pushedAt.getTime() - a.pushedAt.getTime())
      .slice(0, RECENT_REPOS)
      .map(({ name, url, primaryLanguage, pushedAt }) => ({
        name,
        url,
        language: primaryLanguage,
        pushedAt,
      })),
    fetchedAt,
  };
};
