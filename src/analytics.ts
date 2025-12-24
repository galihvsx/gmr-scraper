import type { ParsedReview, ReviewAnalytics } from "./types";

export function calculateAnalytics(reviews: ParsedReview[]): ReviewAnalytics {
  const totalReviews = reviews.length;
  const ratingDistribution: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };

  let totalRating = 0;
  let reviewsWithText = 0;
  let reviewsWithImages = 0;
  let reviewsWithResponse = 0;

  for (const review of reviews) {
    const rating = review.review.rating;
    totalRating += rating;
    ratingDistribution[rating] = (ratingDistribution[rating] || 0) + 1;

    if (review.review.text) reviewsWithText++;
    if (review.images && review.images.length > 0) reviewsWithImages++;
    if (review.response) reviewsWithResponse++;
  }

  return {
    totalReviews,
    averageRating:
      totalReviews > 0 ? Number((totalRating / totalReviews).toFixed(2)) : 0,
    ratingDistribution,
    reviewsWithText,
    reviewsWithImages,
    reviewsWithResponse,
  };
}

export function getTopRatedReviews(
  reviews: ParsedReview[],
  limit: number = 10
): ParsedReview[] {
  return [...reviews]
    .sort((a, b) => b.review.rating - a.review.rating)
    .slice(0, limit);
}

export function getRecentReviews(
  reviews: ParsedReview[],
  limit: number = 10
): ParsedReview[] {
  return [...reviews]
    .sort((a, b) => {
      const dateA = new Date(a.time.published).getTime();
      const dateB = new Date(b.time.published).getTime();
      return dateB - dateA;
    })
    .slice(0, limit);
}

export function groupByRating(
  reviews: ParsedReview[]
): Record<number, ParsedReview[]> {
  const grouped: Record<number, ParsedReview[]> = {
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
  };

  for (const review of reviews) {
    const rating = review.review.rating;
    if (rating >= 1 && rating <= 5) {
      grouped[rating]!.push(review);
    }
  }

  return grouped;
}
