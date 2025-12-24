import { describe, expect, it, vi } from "vitest";
import { withRetry } from "../../src/retry";

describe("withRetry", () => {
  it("should succeed on first attempt", async () => {
    const fn = vi.fn().mockResolvedValue("success");
    const result = await withRetry(fn, { maxAttempts: 3 });

    expect(result).toBe("success");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("should retry on failure and eventually succeed", async () => {
    const fn = vi
      .fn()
      .mockRejectedValueOnce(new Error("fail 1"))
      .mockRejectedValueOnce(new Error("fail 2"))
      .mockResolvedValue("success");

    const result = await withRetry(fn, {
      maxAttempts: 3,
      initialDelay: 10,
    });

    expect(result).toBe("success");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("should throw after max attempts", async () => {
    const fn = vi.fn().mockRejectedValue(new Error("fail"));

    await expect(
      withRetry(fn, { maxAttempts: 2, initialDelay: 10 })
    ).rejects.toThrow("fail");

    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("should respect retry condition", async () => {
    const fn = vi.fn().mockRejectedValue(new Error("InvalidUrlError"));

    await expect(
      withRetry(fn, {
        maxAttempts: 3,
        retryCondition: (error) => error.message !== "InvalidUrlError",
      })
    ).rejects.toThrow("InvalidUrlError");

    expect(fn).toHaveBeenCalledTimes(1);
  });
});
