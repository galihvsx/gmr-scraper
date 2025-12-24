import { SortEnum } from "./types";

/**
 * Resolves a Google Maps URL to its canonical form, handling redirects (e.g., goo.gl).
 * @param url - The input URL.
 * @returns The resolved URL.
 */
export async function resolveUrl(url: string): Promise<string> {
  if (url.includes("goo.gl") || url.includes("maps.app.goo.gl")) {
    const response = await fetch(url, { redirect: "follow", method: "HEAD" });
    return response.url;
  }
  return url;
}

/**
 * Extracts the Place ID (LID:FID) from a Google Maps URL.
 * Matches patterns like !1s0x...:0x...
 * @param url - The Google Maps URL.
 * @returns The extracted Place ID.
 * @throws Error if the ID cannot be found.
 */
export function extractPlaceId(url: string): string {
  const match1 = url.match(/!1s(0x[0-9a-fA-F]+:0x[0-9a-fA-F]+)/);
  if (match1 && match1[1]) {
    return match1[1];
  }

  const match2 = url.match(/!1s([a-zA-Z0-9_:]+)!/);
  if (match2 && match2[1]) {
    return match2[1];
  }

  throw new Error(
    "Could not extract Place ID from URL. Please ensure it is a valid Google Maps Place URL."
  );
}

/**
 * Constructs the RPC URL for fetching reviews.
 * @param placeId - The extracted Place ID.
 * @param sort - Sort entum value.
 * @param nextPageToken - Token for the next page.
 * @param searchQuery - Query to filter reviews.
 * @returns The API URL.
 */
function hexToDec(hex: string): string {
  return BigInt(hex).toString();
}

/**
 * Constructs the RPC URL for fetching reviews.
 * Uses the listentitiesreviews endpoint which uses Decimal IDs.
 */
export function buildRpcUrl(
  placeId: string,
  sort: SortEnum,
  nextPageToken: string = "",
  searchQuery: string = "",
  lang: string = "en"
): string {
  const parts = placeId.split(":");
  if (parts.length !== 2) {
    throw new Error(
      `Invalid Place ID format for listentitiesreviews: ${placeId}`
    );
  }

  const h1 = hexToDec(parts[0]!);
  const h2 = hexToDec(parts[1]!);

  const constantToken = "dzvaXrvAMImImAXHsLPICA";

  const paginationBlock = nextPageToken
    ? `!2m2!2i10!3s${nextPageToken}`
    : `!2m1!2i10`;

  return `https://www.google.com/maps/preview/review/listentitiesreviews?authuser=0&hl=${lang}&gl=in&pb=!1m2!1y${h1}!2y${h2}${paginationBlock}!3e${sort}!4m5!3b1!4b1!5b1!6b1!7b1!5m2!1s${constantToken}!7e81`;
}
