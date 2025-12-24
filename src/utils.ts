import { buildRpcUrl, extractPlaceId, resolveUrl } from "./extractors";
import { parseReviews } from "./parser";
import { SortEnum, type ParsedReview, type SortType } from "./types";

/**
 * Validates the scraper parameters.
 */
export function validateParams(
  url: string,
  sortType: SortType | undefined,
  pages: number | "max" | undefined,
  clean: boolean | undefined
): void {
  if (!url) {
    throw new Error("URL is required");
  }

  if (sortType && !SortEnum[sortType]) {
    throw new Error(
      `Invalid sort type: ${sortType}. Valid options: ${Object.keys(SortEnum)
        .filter((k) => isNaN(Number(k)))
        .join(", ")}`
    );
  }

  if (
    pages !== undefined &&
    pages !== "max" &&
    (typeof pages !== "number" || pages < 1)
  ) {
    throw new Error("Pages must be 'max' or a positive number");
  }
}

/**
 * Fetches reviews from the API.
 */
export async function fetchReviews(
  placeId: string,
  sort: SortEnum,
  nextPageToken: string = "",
  searchQuery: string = "",
  lang: string = "en"
): Promise<{ data: any[]; nextPageToken: string | null }> {
  const apiUrl = buildRpcUrl(placeId, sort, nextPageToken, searchQuery, lang);

  const response = await fetch(apiUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch reviews: ${response.statusText}`);
  }

  const textData = await response.text();
  const cleanJson = textData.replace(/^\)\]\}'/, "");

  let parsedData;
  try {
    parsedData = JSON.parse(cleanJson);
  } catch (e) {
    console.error("Failed to parse JSON:", cleanJson.substring(0, 100));
    throw new Error("Failed to parse API response");
  }

  if (!parsedData || !Array.isArray(parsedData)) {
    console.warn("Unexpected response structure:", parsedData);
    return { data: [], nextPageToken: null };
  }

  const reviews = parsedData[2] || [];
  const nextToken = parsedData[1] || null;

  return { data: reviews, nextPageToken: nextToken };
}

/**
 * Paginates through reviews.
 */
export async function paginateReviews(
  url: string,
  sort: SortEnum,
  pages: number | "max",
  searchQuery: string,
  clean: boolean,
  lang: string = "en"
): Promise<any[] | ParsedReview[]> {
  const resolvedUrl = await resolveUrl(url);
  const placeId = extractPlaceId(resolvedUrl);

  const initial = await fetchReviews(placeId, sort, "", searchQuery, lang);
  let allReviews = [...initial.data];
  let nextPageToken = initial.nextPageToken;

  if (pages === 1 || !nextPageToken) {
    return clean ? parseReviews(allReviews) : allReviews;
  }

  let currentPage = 2;
  const maxPages = pages === "max" ? Infinity : pages;

  while (nextPageToken && currentPage <= maxPages) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      const nextBatch = await fetchReviews(
        placeId,
        sort,
        nextPageToken,
        searchQuery,
        lang
      );
      allReviews = [...allReviews, ...nextBatch.data];
      nextPageToken = nextBatch.nextPageToken;

      if (!nextBatch.data.length && !nextPageToken) {
        break;
      }
    } catch (e) {
      console.error(`Error scraping page ${currentPage}:`, e);
      break;
    }

    currentPage++;
  }

  return clean ? parseReviews(allReviews) : allReviews;
}
