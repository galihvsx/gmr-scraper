import { Cache } from "./cache";
import { extractPlaceId, resolveUrl } from "./extractors";
import { parseReviews } from "./parser";
import { RateLimiter } from "./rate-limiter";
import { SortEnum, type ParsedReview, type ScraperOptions } from "./types";
import { fetchReviews, validateParams } from "./utils";

export async function* scrapeStream(
  url: string,
  options: ScraperOptions = {}
): AsyncGenerator<ParsedReview | any, void, unknown> {
  const {
    sort_type = "relevant",
    search_query = "",
    pages = "max",
    clean = false,
    lang = "en",
    retry,
    cache: cacheOptions,
    rateLimit,
  } = options;

  validateParams(url, sort_type, pages, clean);

  const sort = SortEnum[sort_type];
  const resolvedUrl = await resolveUrl(url);
  const placeId = extractPlaceId(resolvedUrl);

  const cache = cacheOptions?.enabled ? new Cache(cacheOptions) : undefined;
  const rateLimiter = rateLimit ? new RateLimiter(rateLimit) : undefined;

  const retryOptions = {
    ...retry,
  };

  let nextPageToken: string | null = "";
  let currentPage = 1;
  const maxPages = pages === "max" ? Infinity : pages;

  while (currentPage <= maxPages) {
    const result = await fetchReviews(
      placeId,
      sort,
      nextPageToken || "",
      search_query,
      lang,
      cache,
      rateLimiter,
      retryOptions
    );

    const reviews = clean ? parseReviews(result.data) : result.data;

    for (const review of reviews) {
      yield review;
    }

    nextPageToken = result.nextPageToken;

    if (!nextPageToken || !result.data.length) {
      break;
    }

    if (!rateLimiter && currentPage < maxPages) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    currentPage++;
  }
}
