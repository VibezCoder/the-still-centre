import { describe, expect, it } from "vitest";

import { recommendVenue } from "@/lib/site-data";

describe("event venue guidance", () => {
  it.each([
    [1, "Boardroom"],
    [20, "Boardroom"],
    [21, "Senate II"],
    [70, "Senate II"],
    [71, "Senate I"],
    [125, "Senate I"],
    [126, null],
  ])("matches %i guests to the smallest suitable venue", (guestCount, venueName) => {
    expect(recommendVenue(guestCount)?.name ?? null).toBe(venueName);
  });
});
