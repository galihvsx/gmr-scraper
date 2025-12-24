export interface RateLimiterOptions {
  requestsPerSecond?: number;
  burstSize?: number;
}

export class RateLimiter {
  private tokens: number;
  private lastRefill: number;
  private readonly requestsPerSecond: number;
  private readonly burstSize: number;
  private readonly refillRate: number;

  constructor(options: RateLimiterOptions = {}) {
    this.requestsPerSecond = options.requestsPerSecond ?? 2;
    this.burstSize = options.burstSize ?? 5;
    this.tokens = this.burstSize;
    this.lastRefill = Date.now();
    this.refillRate = 1000 / this.requestsPerSecond;
  }

  private refill(): void {
    const now = Date.now();
    const timePassed = now - this.lastRefill;
    const tokensToAdd = Math.floor(timePassed / this.refillRate);

    if (tokensToAdd > 0) {
      this.tokens = Math.min(this.burstSize, this.tokens + tokensToAdd);
      this.lastRefill = now;
    }
  }

  async acquire(): Promise<void> {
    this.refill();

    if (this.tokens > 0) {
      this.tokens--;
      return;
    }

    const waitTime = this.refillRate - (Date.now() - this.lastRefill);
    if (waitTime > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitTime));
      return this.acquire();
    }
  }

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    await this.acquire();
    return fn();
  }
}
