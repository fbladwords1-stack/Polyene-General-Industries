import { REVALIDATE_SECONDS } from "@/lib/constants";

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET ?? "production";
const apiVersion = process.env.SANITY_API_VERSION ?? "2024-10-01";
const token = process.env.SANITY_READ_TOKEN;

/** The site runs on sample content in src/content until a CMS project is set. */
export const cmsEnabled = Boolean(projectId);

/**
 * Minimal GROQ client using fetch, so no SDK ships to the browser.
 * Results are cached and tagged; the /api/revalidate webhook clears tags.
 */
export async function cmsQuery<T>(
  query: string,
  params: Record<string, string | number | boolean> = {},
  tags: string[] = ["cms"],
): Promise<T | null> {
  if (!cmsEnabled) return null;
  const search = new URLSearchParams({ query });
  for (const [key, value] of Object.entries(params)) search.set(`$${key}`, JSON.stringify(value));
  const host = token ? "api.sanity.io" : "apicdn.sanity.io";
  const url = `https://${projectId}.${host}/v${apiVersion}/data/query/${dataset}?${search}`;
  try {
    const res = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: REVALIDATE_SECONDS, tags: ["cms", ...tags] },
    });
    if (!res.ok) {
      console.error(`[cms] ${res.status} for query`, query.slice(0, 80));
      return null;
    }
    const json = (await res.json()) as { result: T };
    return json.result;
  } catch (error) {
    console.error("[cms] request failed", error);
    return null;
  }
}
