import { describe, expect, it } from "vitest";
import { buildRpcUrl, extractPlaceId } from "../../src/extractors";
import { SortEnum } from "../../src/types";

describe("extractPlaceId", () => {
  it("should extract place ID from standard URL", () => {
    const url =
      "https://www.google.com/maps/place/Test/@-8.594453,115.1840695,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd23947ae692a4b:0x74b361782e65f752";
    const placeId = extractPlaceId(url);
    expect(placeId).toBe("0x2dd23947ae692a4b:0x74b361782e65f752");
  });

  it("should throw error for invalid URL", () => {
    const url = "https://www.google.com/maps";
    expect(() => extractPlaceId(url)).toThrow();
  });
});

describe("buildRpcUrl", () => {
  it("should build correct RPC URL", () => {
    const placeId = "0x2dd23947ae692a4b:0x74b361782e65f752";
    const url = buildRpcUrl(placeId, SortEnum.newest, "", "", "en");

    expect(url).toContain("listentitiesreviews");
    expect(url).toContain("hl=en");
    expect(url).toContain("!3e2");
  });

  it("should include pagination token when provided", () => {
    const placeId = "0x2dd23947ae692a4b:0x74b361782e65f752";
    const url = buildRpcUrl(placeId, SortEnum.newest, "token123", "", "en");

    expect(url).toContain("token123");
  });
});
