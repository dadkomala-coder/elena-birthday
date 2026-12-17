import { describe, expect, it } from "vitest";

import { HOPES_MAX, hopesSchema } from "@/lib/forecast";

describe("hopes input", () => {
  it("rejects empty hopes and hopes longer than the limit", () => {
    expect(hopesSchema.safeParse({ hopes: "   " }).success).toBe(false);
    expect(hopesSchema.safeParse({ hopes: "a".repeat(HOPES_MAX + 1) }).success).toBe(false);
    expect(hopesSchema.safeParse({ hopes: " read more books " }).data?.hopes).toBe("read more books");
  });
});
