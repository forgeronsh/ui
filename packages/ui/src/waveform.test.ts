import { describe, expect, it } from "vitest";
import { waveBars } from "./waveform";

describe("waveBars", () => {
  it("draws the same bars for the same seed, at least 3 px tall", () => {
    expect(waveBars(52, 3)).toEqual(waveBars(52, 3));
    expect(waveBars(52, 3)).not.toEqual(waveBars(52, 8));
    expect(Math.min(...waveBars(90, 8))).toBeGreaterThanOrEqual(3);
    expect(waveBars(10).length).toBe(10);
  });
});
