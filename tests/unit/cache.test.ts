import { beforeEach, describe, expect, it } from "vitest";
import { Cache, createCacheKey } from "../../src/cache";

describe("Cache", () => {
  let cache: Cache;

  beforeEach(() => {
    cache = new Cache({ ttl: 1000, maxSize: 3 });
  });

  it("should store and retrieve values", () => {
    cache.set("key1", "value1");
    expect(cache.get("key1")).toBe("value1");
  });

  it("should return undefined for non-existent keys", () => {
    expect(cache.get("nonexistent")).toBeUndefined();
  });

  it("should expire values after TTL", async () => {
    cache = new Cache({ ttl: 50 });
    cache.set("key1", "value1");

    expect(cache.get("key1")).toBe("value1");

    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(cache.get("key1")).toBeUndefined();
  });

  it("should respect max size", () => {
    cache.set("key1", "value1");
    cache.set("key2", "value2");
    cache.set("key3", "value3");
    cache.set("key4", "value4");

    expect(cache.size()).toBeLessThanOrEqual(3);
  });

  it("should clear all entries", () => {
    cache.set("key1", "value1");
    cache.set("key2", "value2");
    cache.clear();

    expect(cache.size()).toBe(0);
  });
});

describe("createCacheKey", () => {
  it("should create unique cache keys", () => {
    const key1 = createCacheKey("place1", 1, "token1", "query1", "en");
    const key2 = createCacheKey("place2", 1, "token1", "query1", "en");
    const key3 = createCacheKey("place1", 2, "token1", "query1", "en");

    expect(key1).not.toBe(key2);
    expect(key1).not.toBe(key3);
  });
});
