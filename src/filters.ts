import type { FilterOptions, ParsedReview } from "./types";

export function filterReviews(
  reviews: ParsedReview[],
  filters: FilterOptions
): ParsedReview[] {
  return reviews.filter((review) => {
    if (
      filters.minRating !== undefined &&
      review.review.rating < filters.minRating
    ) {
      return false;
    }

    if (
      filters.maxRating !== undefined &&
      review.review.rating > filters.maxRating
    ) {
      return false;
    }

    if (filters.hasText !== undefined) {
      const hasText = !!review.review.text;
      if (filters.hasText !== hasText) {
        return false;
      }
    }

    if (filters.hasImages !== undefined) {
      const hasImages = !!review.images && review.images.length > 0;
      if (filters.hasImages !== hasImages) {
        return false;
      }
    }

    if (filters.hasResponse !== undefined) {
      const hasResponse = !!review.response;
      if (filters.hasResponse !== hasResponse) {
        return false;
      }
    }

    if (filters.keywords && filters.keywords.length > 0) {
      const text = (review.review.text || "").toLowerCase();
      const hasKeyword = filters.keywords.some((keyword) =>
        text.includes(keyword.toLowerCase())
      );
      if (!hasKeyword) {
        return false;
      }
    }

    return true;
  });
}

export function searchReviews(
  reviews: ParsedReview[],
  query: string
): ParsedReview[] {
  const lowerQuery = query.toLowerCase();
  return reviews.filter((review) => {
    const text = (review.review.text || "").toLowerCase();
    const authorName = review.author.name.toLowerCase();
    return text.includes(lowerQuery) || authorName.includes(lowerQuery);
  });
}
