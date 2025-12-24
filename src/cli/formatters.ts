import type { ParsedReview } from "../types";

export function formatJSON(data: any): string {
  return JSON.stringify(data, null, 2);
}

export function formatTable(reviews: ParsedReview[] | any[]): string {
  if (!reviews || reviews.length === 0) {
    return "No reviews found.";
  }

  const isClean = "review_id" in reviews[0];

  if (!isClean) {
    return "Table format only available with --clean flag";
  }

  const cleanReviews = reviews as ParsedReview[];

  const header = [
    "Author".padEnd(20),
    "Rating".padEnd(8),
    "Date".padEnd(12),
    "Text".padEnd(50),
  ].join(" | ");

  const separator = "-".repeat(header.length);

  const rows = cleanReviews.slice(0, 20).map((review) => {
    const author = review.author.name.substring(0, 18).padEnd(20);
    const rating = "⭐".repeat(review.review.rating).padEnd(8);
    const date = review.time.published.substring(0, 10).padEnd(12);
    const text = (review.review.text || "No text")
      .substring(0, 48)
      .replace(/\n/g, " ")
      .padEnd(50);

    return [author, rating, date, text].join(" | ");
  });

  return [header, separator, ...rows].join("\n");
}

export function formatCSV(reviews: ParsedReview[] | any[]): string {
  if (!reviews || reviews.length === 0) {
    return "No reviews found.";
  }

  const isClean = "review_id" in reviews[0];

  if (!isClean) {
    return "CSV format only available with --clean flag";
  }

  const cleanReviews = reviews as ParsedReview[];

  const header = [
    "review_id",
    "author_name",
    "rating",
    "published",
    "text",
    "has_images",
    "has_response",
  ].join(",");

  const rows = cleanReviews.map((review) => {
    const text = (review.review.text || "")
      .replace(/"/g, '""')
      .replace(/\n/g, " ");

    return [
      review.review_id,
      `"${review.author.name.replace(/"/g, '""')}"`,
      review.review.rating,
      review.time.published,
      `"${text}"`,
      review.images && review.images.length > 0 ? "yes" : "no",
      review.response ? "yes" : "no",
    ].join(",");
  });

  return [header, ...rows].join("\n");
}
