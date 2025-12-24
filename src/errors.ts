export class ScraperError extends Error {
  constructor(message: string, public readonly code?: string) {
    super(message);
    this.name = "ScraperError";
    Error.captureStackTrace(this, this.constructor);
  }
}

export class InvalidUrlError extends ScraperError {
  constructor(message: string) {
    super(message, "INVALID_URL");
    this.name = "InvalidUrlError";
  }
}

export class FetchError extends ScraperError {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly response?: string
  ) {
    super(message, "FETCH_ERROR");
    this.name = "FetchError";
  }
}

export class ParseError extends ScraperError {
  constructor(message: string, public readonly data?: any) {
    super(message, "PARSE_ERROR");
    this.name = "ParseError";
  }
}

export class RateLimitError extends ScraperError {
  constructor(
    message: string = "Rate limit exceeded",
    public readonly retryAfter?: number
  ) {
    super(message, "RATE_LIMIT");
    this.name = "RateLimitError";
  }
}

export class TimeoutError extends ScraperError {
  constructor(message: string = "Request timeout") {
    super(message, "TIMEOUT");
    this.name = "TimeoutError";
  }
}
