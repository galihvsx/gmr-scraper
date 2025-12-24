import { describe, expect, it } from "vitest";
import { calculateAnalytics, groupByRating } from "../../src/analytics";
import type { ParsedReview } from "../../src/types";

const mockReviews: ParsedReview[] = [
  {
    review_id: "1",
    time: { published: "2024-01-01", last_edited: null },
    author: { name: "User 1", profile_url: "", url: "", id: "1" },
    review: { rating: 5, text: "Great!", language: "en" },
    images: null,
    source: "Google",
    response: null,
  },
  {
    review_id: "2",
    time: { published: "2024-01-02", last_edited: null },
    author: { name: "User 2", profile_url: "", url: "", id: "2" },
    review: { rating: 4, text: null, language: "en" },
    images: [
      {
        id: "1",
        url: "",
        size: { width: 100, height: 100 },
        location: { friendly: null, lat: 0, long: 0 },
        caption: null,
      },
    ],
    source: "Google",
    response: {
      text: "Thanks!",
      time: { published: "2024-01-03", last_edited: null },
    },
  },
  {
    review_id: "3",
    time: { published: "2024-01-03", last_edited: null },
    author: { name: "User 3", profile_url: "", url: "", id: "3" },
    review: { rating: 5, text: "Excellent!", language: "en" },
    images: null,
    source: "Google",
    response: null,
  },
];

describe("calculateAnalytics", () => {
  it("should calculate correct analytics", () => {
    const analytics = calculateAnalytics(mockReviews);

    expect(analytics.totalReviews).toBe(3);
    expect(analytics.averageRating).toBe(4.67);
    expect(analytics.ratingDistribution[5]).toBe(2);
    expect(analytics.ratingDistribution[4]).toBe(1);
    expect(analytics.reviewsWithText).toBe(2);
    expect(analytics.reviewsWithImages).toBe(1);
    expect(analytics.reviewsWithResponse).toBe(1);
  });

  it("should handle empty reviews", () => {
    const analytics = calculateAnalytics([]);

    expect(analytics.totalReviews).toBe(0);
    expect(analytics.averageRating).toBe(0);
  });
});

describe("groupByRating", () => {
  it("should group reviews by rating", () => {
    const grouped = groupByRating(mockReviews);

    expect(grouped[5]).toHaveLength(2);
    expect(grouped[4]).toHaveLength(1);
    expect(grouped[3]).toHaveLength(0);
  });
});
