import { SortEnum, type ScraperOptions, type SortType } from "./types";
import { paginateReviews, validateParams } from "./utils";

export * from "./types";

/**
 * Scrapes reviews from a given Google Maps URL.
 *
 * @param url - The URL of the Google Maps location to scrape reviews from.
 * @param options - The options for scraping.
 * @returns Returns an array of reviews (parsed or raw).
 */
export async function scraper(
  url: string,
  options: ScraperOptions = {}
): Promise<any> {
  const {
    sort_type = "relevant" as SortType,
    search_query = "",
    pages = "max",
    clean = false,
    lang = "en",
  } = options;

  validateParams(url, sort_type, pages, clean);

  const sort = SortEnum[sort_type];

  try {
    return await paginateReviews(url, sort, pages, search_query, clean, lang);
  } catch (e) {
    console.error("Scraper Error:", e);
    throw e;
  }
}
