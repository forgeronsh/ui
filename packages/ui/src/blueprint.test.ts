import { describe, expect, it } from "vitest";
import { blueprintCells } from "./blueprint";
import { BLUEPRINT_SCENES } from "./blueprint-scenes";

describe("blueprintCells", () => {
  it("decodes every scene to one slot per cell", () => {
    for (const scene of Object.keys(BLUEPRINT_SCENES) as Array<keyof typeof BLUEPRINT_SCENES>) {
      const { w, h } = BLUEPRINT_SCENES[scene];
      const cells = blueprintCells(scene);
      expect(cells.length).toBe(w * h);
      expect(Math.max(...cells)).toBeLessThanOrEqual(7);
      expect(cells.some((c) => c === 2)).toBe(true);
    }
  });
});
