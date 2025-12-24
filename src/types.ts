export enum SortEnum {
  relevant = 1,
  newest = 2,
  highest_rating = 3,
  lowest_rating = 4,
}

export type SortType = keyof typeof SortEnum;

export interface ScraperOptions {
  sort_type?: SortType;
  search_query?: string;
  pages?: number | "max";
  clean?: boolean;
  lang?: string;
  retry?: RetryOptions;
  cache?: CacheOptions;
  rateLimit?: RateLimitOptions;
  timeout?: number;
  onProgress?: ProgressCallback;
}

export interface RetryOptions {
  maxAttempts?: number;
  initialDelay?: number;
  maxDelay?: number;
  backoffMultiplier?: number;
  timeout?: number;
  retryCondition?: (error: Error) => boolean;
}

export interface CacheOptions {
  enabled?: boolean;
  ttl?: number;
  maxSize?: number;
}

export interface RateLimitOptions {
  requestsPerSecond?: number;
  burstSize?: number;
}

export type ProgressCallback = (current: number, total: number | "max") => void;

export interface ReviewTime {
  published: string;
  last_edited: string | null;
}

export interface ReviewAuthor {
  name: string;
  profile_url: string;
  url: string;
  id: string;
}

export interface ReviewContent {
  rating: number;
  text: string | null;
  original_text?: string | null;
  language: string | null;
}

export interface ReviewImageSize {
  width: number;
  height: number;
}

export interface ReviewImageLocation {
  friendly: string | null;
  lat: number;
  long: number;
}

export interface ReviewImage {
  id: string;
  url: string;
  size: ReviewImageSize;
  location: ReviewImageLocation;
  caption: string | null;
}

export interface ReviewResponse {
  text: string;
  time: ReviewTime;
}

export interface ParsedReview {
  review_id: string;
  time: ReviewTime;
  author: ReviewAuthor;
  review: ReviewContent;
  images: ReviewImage[] | null;
  source: string;
  response: ReviewResponse | null;
}

export interface ReviewAnalytics {
  totalReviews: number;
  averageRating: number;
  ratingDistribution: Record<number, number>;
  reviewsWithText: number;
  reviewsWithImages: number;
  reviewsWithResponse: number;
}

export interface BatchResult {
  url: string;
  placeId?: string;
  reviews: ParsedReview[] | any[];
  analytics?: ReviewAnalytics;
  error?: Error;
}

export interface FilterOptions {
  minRating?: number;
  maxRating?: number;
  hasText?: boolean;
  hasImages?: boolean;
  hasResponse?: boolean;
  keywords?: string[];
}
