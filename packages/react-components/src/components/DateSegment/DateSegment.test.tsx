import { describe, expect, test } from "vitest";

import normalizeDateLiteral from "../../utils/normalizeDateLiteral";

describe("DateSegment literal normalization", () => {
  test("replaces narrow no-break spaces", () => {
    expect(normalizeDateLiteral("\u202f")).toBe(" ");
    expect(normalizeDateLiteral("\u2066\u202f\u2069")).toBe("\u2066 \u2069");
  });

  test("leaves other literals alone", () => {
    expect(normalizeDateLiteral(":")).toBe(":");
    expect(normalizeDateLiteral(" ")).toBe(" ");
  });
});
