import { describe, expect, it } from "vitest";
import {
  motionFrame,
  motionPath,
  motionSettled,
  restingAt,
  stepMotion,
  type GlyphMotionSpec,
} from "./glyph-motion";
import { statusFrames } from "./glyphs";

// A line of states 0..4; the frames of a pair are labelled so that each one says where it is.
const spec: GlyphMotionSpec<number, string> = {
  rest: (s) => `${s}`,
  pair: (a, b) => [`${a}>${b}:1`, `${a}>${b}:2`, `${b}`],
  next: (from, target) => (from === target ? from : from + Math.sign(target - from)),
};

const known = new Set<string>();
for (let a = 0; a < 5; a++) {
  known.add(`${a}`);
  for (const b of [a - 1, a + 1])
    if (b >= 0 && b < 5) for (const f of spec.pair(a, b)) known.add(f);
}

describe("glyph motion", () => {
  it("walks from state to state through the frames of each pair", () => {
    expect(motionPath(0, 2, spec)).toEqual(["0", "0>1:1", "0>1:2", "1", "1>2:1", "1>2:2", "2"]);
  });

  it("walks back down the same frames when the target turns round", () => {
    let m = restingAt(0);
    const shown: string[] = [];
    for (let n = 0; n < 2; n++) {
      m = stepMotion(m, 3, spec);
      shown.push(motionFrame(m, spec));
    }
    for (let n = 0; n < 20 && !motionSettled(m, 0); n++) {
      m = stepMotion(m, 0, spec);
      shown.push(motionFrame(m, spec));
    }
    expect(shown).toEqual(["0>1:1", "0>1:2", "0>1:1", "0"]);
  });

  it("only ever shows a known frame, whatever the targets", () => {
    let m = restingAt(2);
    let seed = 7;
    for (let n = 0; n < 500; n++) {
      seed = (seed * 48271) % 2147483647;
      const target = seed % 5;
      for (let k = 0; k < (seed % 4) + 1; k++) {
        m = stepMotion(m, target, spec);
        expect(known.has(motionFrame(m, spec))).toBe(true);
      }
    }
  });
});

describe("status frames", () => {
  it("has no frame for no change, and lands on the status", () => {
    expect(statusFrames("review", "review")).toEqual([]);
    expect(statusFrames("backlog", "done").at(-1)?.status).toBe("done");
  });

  it("never shows the tick when going from in review down to backlog", () => {
    // the tick is done's holes in a full disc: no frame on the way down may hold done's rows
    for (const f of statusFrames("review", "backlog")) expect(f.status).not.toBe("done");
  });
});
