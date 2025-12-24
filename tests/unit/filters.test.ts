import { describe, expect, it } from "vitest";
import { filterReviews, searchReviews } from "../../src/filters";
import type { ParsedReview } from "../../src/types";

const mockReviews: ParsedReview[] = [
  {
    review_id: "1",
    time: { published: "2024-01-01", last_edited: null },
    author: { name: "John Doe", profile_url: "", url: "", id: "1" },
    review: { rating: 5, text: "Excellent service!", language: "en" },
    images: null,
    source: "Google",
    response: null,
  },
  {
    review_id: "2",
    time: { published: "2024-01-02", last_edited: null },
    author: { name: "Jane Smith", profile_url: "", url: "", id: "2" },
    review: { rating: 3, text: null, language: "en" },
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
    author: { name: "Bob Wilson", profile_url: "", url: "", id: "3" },
    review: { rating: 4, text: "Good experience", language: "en" },
    images: null,
    source: "Google",
    response: null,
  },
];

describe("filterReviews", () => {
  it("should filter by minimum rating", () => {
    const filtered = filterReviews(mockReviews, { minRating: 4 });
    expect(filtered).toHaveLength(2);
  });

  it("should filter by maximum rating", () => {
    const filtered = filterReviews(mockReviews, { maxRating: 4 });
    expect(filtered).toHaveLength(2);
  });

  it("should filter by text presence", () => {
    const filtered = filterReviews(mockReviews, { hasText: true });
    expect(filtered).toHaveLength(2);
  });

  it("should filter by images presence", () => {
    const filtered = filterReviews(mockReviews, { hasImages: true });
    expect(filtered).toHaveLength(1);
  });

  it("should filter by response presence", () => {
    const filtered = filterReviews(mockReviews, { hasResponse: true });
    expect(filtered).toHaveLength(1);
  });

  it("should filter by keywords", () => {
    const filtered = filterReviews(mockReviews, {
      keywords: ["excellent", "service"],
    });
    expect(filtered).toHaveLength(1);
  });

  it("should apply multiple filters", () => {
    const filtered = filterReviews(mockReviews, {
      minRating: 4,
      hasText: true,
    });
    expect(filtered).toHaveLength(2);
  });
});

describe("searchReviews", () => {
  it("should search in review text", () => {
    const results = searchReviews(mockReviews, "excellent");
    expect(results).toHaveLength(1);
  });

  it("should search in author name", () => {
    const results = searchReviews(mockReviews, "Jane");
    expect(results).toHaveLength(1);
  });

  it("should be case insensitive", () => {
    const results = searchReviews(mockReviews, "EXCELLENT");
    expect(results).toHaveLength(1);
  });
});
