import "server-only";

import { z } from "zod";

import { env } from "@/env";
import { type GithubData } from "@/lib/types";

const MAX_PAGES = 10;

/** Pesannya aman ditampilkan ke admin. */
export class GithubError extends Error {}

const query = /* GraphQL */ `
  query ($username: String!, $after: String) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
        }
      }
      repositories(
        first: 100
        after: $after
        privacy: PUBLIC
        ownerAffiliations: OWNER
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        nodes {
          name
          url
          isFork
          pushedAt
          primaryLanguage {
            name
          }
          languages(first: 20, orderBy: { field: SIZE, direction: DESC }) {
            edges {
              size
              node {
                name
              }
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
`;

const responseSchema = z.object({
  data: z
    .object({
      user: z
        .object({
          contributionsCollection: z.object({
            contributionCalendar: z.object({ totalContributions: z.number() }),
          }),
          repositories: z.object({
            nodes: z.array(
              z.object({
                name: z.string(),
                url: z.string().url(),
                isFork: z.boolean(),
                pushedAt: z.string().nullable(),
                primaryLanguage: z.object({ name: z.string() }).nullable(),
                languages: z
                  .object({
                    edges: z.array(
                      z.object({
                        size: z.number(),
                        node: z.object({ name: z.string() }),
                      }),
                    ),
                  })
                  .nullable(),
              }),
            ),
            pageInfo: z.object({
              hasNextPage: z.boolean(),
              endCursor: z.string().nullable(),
            }),
          }),
        })
        .nullable(),
    })
    .nullish(),
});

const fetchPage = async (username: string, after: string | null) => {
  if (!env.GITHUB_READ_TOKEN) {
    throw new GithubError("GITHUB_READ_TOKEN belum diisi di .env.");
  }
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.GITHUB_READ_TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-website",
    },
    body: JSON.stringify({ query, variables: { username, after } }),
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status === 401) {
    throw new GithubError("GITHUB_READ_TOKEN salah atau sudah kedaluwarsa.");
  }
  if (!response.ok) {
    throw new GithubError(`GitHub sedang bermasalah (${response.status}).`);
  }

  const parsed = responseSchema.safeParse(await response.json());
  if (!parsed.success || !parsed.data.data) {
    throw new GithubError("Jawaban GitHub tidak bisa dibaca.");
  }
  const { user } = parsed.data.data;
  if (!user) {
    throw new GithubError(`Akun GitHub “${username}” tidak ditemukan.`);
  }
  return user;
};

/** Mengambil semua repo publik dan total kontribusi setahun terakhir (PRD 9.5). */
export const fetchGithubData = async (
  username: string,
): Promise<GithubData> => {
  const repos: GithubData["repos"] = [];
  let contributions = 0;
  let after: string | null = null;

  for (let page = 0; page < MAX_PAGES; page++) {
    const user = await fetchPage(username, after);
    contributions =
      user.contributionsCollection.contributionCalendar.totalContributions;
    for (const { primaryLanguage, languages, ...repo } of user.repositories
      .nodes) {
      repos.push({
        ...repo,
        primaryLanguage: primaryLanguage?.name ?? null,
        languages:
          languages?.edges.map(({ size, node }) => ({
            name: node.name,
            size,
          })) ?? [],
      });
    }
    const { hasNextPage, endCursor } = user.repositories.pageInfo;
    if (!hasNextPage) break;
    after = endCursor;
  }

  return { username, contributions, repos };
};
