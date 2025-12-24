import { Cache, createCacheKey } from "./cache";
import { FetchError, InvalidUrlError } from "./errors";
import { buildRpcUrl, extractPlaceId, resolveUrl } from "./extractors";
import { parseReviews } from "./parser";
import { RateLimiter } from "./rate-limiter";
import { withRetry } from "./retry";
import {
  SortEnum,
  type ParsedReview,
  type ProgressCallback,
  type RetryOptions,
  type SortType,
} from "./types";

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
    throw new InvalidUrlError("URL is required");
  }

  if (sortType && !SortEnum[sortType]) {
    throw new InvalidUrlError(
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
    throw new InvalidUrlError("Pages must be 'max' or a positive number");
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
  lang: string = "en",
  cache?: Cache,
  rateLimiter?: RateLimiter,
  retryOptions?: RetryOptions
): Promise<{ data: any[]; nextPageToken: string | null }> {
  const cacheKey = cache
    ? createCacheKey(placeId, sort, nextPageToken, searchQuery, lang)
    : "";

  if (cache && cacheKey) {
    const cached = cache.get(cacheKey);
    if (cached) {
      return cached;
    }
  }

  const fetchFn = async () => {
    const apiUrl = buildRpcUrl(placeId, sort, nextPageToken, searchQuery, lang);

    const actualFetch = async () => {
      const response = await fetch(apiUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
      });

      if (!response.ok) {
        throw new FetchError(
          `Failed to fetch reviews: ${response.statusText}`,
          response.status
        );
      }

      const textData = await response.text();
      const cleanJson = textData.replace(/^\)\]\}'/, "");

      let parsedData;
      try {
        parsedData = JSON.parse(cleanJson);
      } catch (e) {
        console.error("Failed to parse JSON:", cleanJson.substring(0, 100));
        throw new FetchError("Failed to parse API response");
      }

      if (!parsedData || !Array.isArray(parsedData)) {
        console.warn("Unexpected response structure:", parsedData);
        return { data: [], nextPageToken: null };
      }

      const reviews = parsedData[2] || [];
      const nextToken = parsedData[1] || null;

      return { data: reviews, nextPageToken: nextToken };
    };

    if (rateLimiter) {
      return rateLimiter.execute(actualFetch);
    }
    return actualFetch();
  };

  const result = retryOptions
    ? await withRetry(fetchFn, retryOptions)
    : await fetchFn();

  if (cache && cacheKey) {
    cache.set(cacheKey, result);
  }

  return result;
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
  lang: string = "en",
  cache?: Cache,
  rateLimiter?: RateLimiter,
  retryOptions?: RetryOptions,
  onProgress?: ProgressCallback
): Promise<any[] | ParsedReview[]> {
  const resolvedUrl = await resolveUrl(url);
  const placeId = extractPlaceId(resolvedUrl);

  const initial = await fetchReviews(
    placeId,
    sort,
    "",
    searchQuery,
    lang,
    cache,
    rateLimiter,
    retryOptions
  );
  let allReviews = [...initial.data];
  let nextPageToken = initial.nextPageToken;

  if (onProgress) {
    onProgress(1, pages);
  }

  if (pages === 1 || !nextPageToken) {
    return clean ? parseReviews(allReviews) : allReviews;
  }

  let currentPage = 2;
  const maxPages = pages === "max" ? Infinity : pages;

  while (nextPageToken && currentPage <= maxPages) {
    if (!rateLimiter) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    try {
      const nextBatch = await fetchReviews(
        placeId,
        sort,
        nextPageToken,
        searchQuery,
        lang,
        cache,
        rateLimiter,
        retryOptions
      );
      allReviews = [...allReviews, ...nextBatch.data];
      nextPageToken = nextBatch.nextPageToken;

      if (onProgress) {
        onProgress(currentPage, pages);
      }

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
